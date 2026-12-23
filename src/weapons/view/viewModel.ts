import * as THREE from 'three';
import type { GameContext } from '../../core/types';
import type { Arsenal } from '../arsenal';
import { inFront, type WeaponModel } from './parts';
import { buildPistol } from './pistol';
import { buildRifle } from './rifle';

/** Field of view the models were posed for. The camera's zoom does not resize them. */
const VIEW_FOV = 58;
const FLASH_TIME = 0.045;

const ramp = THREE.MathUtils.smoothstep;
/** 0 to 1 and back: up over a..b, held, down over c..d. */
const pulse = (t: number, a: number, b: number, c: number, d: number) => ramp(t, a, b) * (1 - ramp(t, c, d));

/** A disc that fades from white-hot to nothing, and tongues at the given angles. Additive, so black is clear. */
function flashShape(angles: number[], seed: number): THREE.BufferGeometry {
  const position: number[] = [];
  const color: number[] = [];
  const vertex = (angle: number, radius: number, r: number, g: number, b: number) => {
    position.push(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
    color.push(r, g, b);
  };
  for (let i = 0; i < 14; i++) {
    vertex(0, 0, 7, 5, 2.6);
    vertex((i / 14) * Math.PI * 2, 0.042, 0, 0, 0);
    vertex(((i + 1) / 14) * Math.PI * 2, 0.042, 0, 0, 0);
  }
  angles.forEach((angle, i) => {
    const length = 0.065 + ((i * 37 + seed * 53) % 11) * 0.0045;
    vertex(angle - 0.42, 0.018, 3.4, 1.5, 0.4);
    vertex(angle, length, 0, 0, 0);
    vertex(angle + 0.42, 0.018, 3.4, 1.5, 0.4);
    vertex(0, 0, 4, 2.2, 0.7);
    vertex(angle - 0.42, 0.018, 3.4, 1.5, 0.4);
    vertex(angle + 0.42, 0.018, 3.4, 1.5, 0.4);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
  return g;
}

export function createViewModel(ctx: GameContext, arsenal: Arsenal) {
  const root = new THREE.Group();
  root.name = 'view-model';
  const gun = new THREE.Group();
  root.add(gun);
  const aimUniform = { value: 0 };
  const lit = inFront(new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 42, specular: 0x34383c }), { aim: aimUniform });
  const models: WeaponModel[] = [buildRifle(), buildPistol()];
  const meshes = models.map((m) => {
    const body = new THREE.Mesh(m.body, lit);
    const magazine = new THREE.Mesh(m.magazine, lit);
    body.frustumCulled = magazine.frustumCulled = false;
    const group = new THREE.Group();
    group.add(body, magazine);
    group.visible = false;
    gun.add(group);
    return { group, magazine };
  });

  // A soft bright core with a few uneven tongues of flame; each shot takes one of the shapes.
  const flashes = [flashShape([0.2, 1.9, 3.3, 5.1], 0), flashShape([0.9, 2.4, 4.4], 1), flashShape([1.4, 3.0, 3.9, 5.6, 0.1], 2)];
  const flashMaterial = inFront(new THREE.MeshBasicMaterial({
    vertexColors: true, transparent: true, depthWrite: false, depthTest: false,
    blending: THREE.AdditiveBlending, side: THREE.DoubleSide, forceSinglePass: true,
  }));
  const flash = new THREE.Mesh(flashes[0], flashMaterial);
  flash.frustumCulled = false;
  flash.renderOrder = 10;
  flash.visible = false;
  gun.add(flash);
  // Always in the scene so that firing never changes the light count and recompiles shaders.
  const light = new THREE.PointLight(0xffa050, 0, 11, 2);
  root.visible = false;
  ctx.scene.add(root, light);

  let flashTime = 0;
  let rest = 0;
  let calm = 0;
  let peaceful = false;
  let kick = 0;
  let kickSpeed = 0;
  let sprint = 0;
  let bobPhase = 0;
  let bob = 0;
  let lastYaw = 0;
  let lastPitch = 0;
  const sway = new THREE.Vector2();

  function place(dt: number): void {
    const player = ctx.player;
    const camera = ctx.camera;
    const current = arsenal.current;
    const model = models[current];
    // In flight without a fight the gun is put away and the HUD fades, for the view.
    const busy = !player.flying || player.aim > 0.05 || arsenal.reloading || ctx.input.held('fire');
    calm = busy ? 0 : calm + dt;
    rest = THREE.MathUtils.clamp(rest + (calm > 0.8 ? 2.2 : -9) * dt, 0, 1);
    root.visible = player.alive && rest < 0.99;
    if (rest > 0.99 !== peaceful && typeof document !== 'undefined') {
      peaceful = !peaceful;
      document.documentElement?.classList?.toggle('peaceful', peaceful);
    }
    for (let i = 0; i < meshes.length; i++) meshes[i].group.visible = i === current;

    const aim = ramp(player.aim, 0, 1);
    aimUniform.value = aim;
    gun.scale.setScalar(model.scale);
    const loose = 1 - 0.9 * aim;
    const speed = Math.hypot(player.velocity.x, player.velocity.z);
    sprint += ((player.sprinting && speed > 3 && !arsenal.reloading ? 1 : 0) - sprint) * Math.min(1, 9 * dt);
    bob += ((player.grounded ? Math.min(1.5, speed / 4.2) : 0) - bob) * Math.min(1, 8 * dt);
    bobPhase += speed * dt * 1.85;

    // The gun trails the view a little when it turns.
    const turn = THREE.MathUtils.euclideanModulo(player.yaw - lastYaw + Math.PI, Math.PI * 2) - Math.PI;
    const tip = player.pitch - lastPitch;
    lastYaw = player.yaw;
    lastPitch = player.pitch;
    const back = 1 - Math.exp(-10 * dt);
    sway.x = THREE.MathUtils.clamp(sway.x + turn * 0.25, -0.05, 0.05) * (1 - back);
    sway.y = THREE.MathUtils.clamp(sway.y - tip * 0.25, -0.04, 0.04) * (1 - back);

    // Recoil kick: a stiff, well damped spring.
    for (let left = Math.min(dt, 0.1); left > 1e-6; left -= 1 / 60) {
      const h = Math.min(left, 1 / 60);
      kickSpeed += (-560 * kick - 42 * kickSpeed) * h;
      kick += kickSpeed * h;
    }

    const t = arsenal.reloading ? arsenal.reloadProgress : 0;
    const tilt = pulse(t, 0, 0.16, 0.82, 1);
    const out = pulse(t, 0.14, 0.34, 0.52, 0.72);
    const slap = pulse(t, 0.72, 0.78, 0.78, 0.86);
    const down = Math.max(arsenal.holstered, rest);

    gun.position.lerpVectors(model.hip, model.aimed, aim);
    gun.position.x += (sway.x * 0.5 + Math.sin(bobPhase) * 0.011 * bob) * loose - 0.06 * sprint - 0.03 * tilt;
    gun.position.y += (sway.y * 0.5 - Math.abs(Math.cos(bobPhase)) * 0.012 * bob) * loose
      - 0.07 * sprint - 0.035 * tilt + 0.012 * slap - 0.3 * down - kick * 0.05 * loose;
    gun.position.z += kick * (0.55 - 0.3 * aim);
    gun.rotation.set(
      kick * (0.9 - 0.7 * aim) + sway.y * loose - 0.3 * sprint + 0.22 * tilt - 0.8 * down,
      sway.x * loose + 0.75 * sprint + 0.2 * tilt,
      sway.x * 0.8 * loose + 0.2 * sprint + 0.55 * tilt - 0.08 * slap,
      'YXZ',
    );
    meshes[current].magazine.position.set(-0.05 * out, -0.3 * out, 0.04 * out);

    flashTime -= dt;
    flash.visible = flashTime > 0;
    light.intensity *= Math.exp(-32 * dt);
    if (light.intensity < 0.05) light.intensity = 0;

    root.position.copy(camera.position);
    root.quaternion.copy(camera.quaternion);
    const zoom = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) / Math.tan(THREE.MathUtils.degToRad(VIEW_FOV) / 2);
    root.scale.set(zoom, zoom, 1);
    root.updateMatrixWorld(true);
  }

  return {
    root,
    place,
    fire(): void {
      const model = models[arsenal.current];
      // A hard jump back at the hip that settles before the next round; gentler down the sights.
      kickSpeed += (arsenal.current === 0 ? 2.2 : 3.6) * (1 - 0.45 * ctx.player.aim);
      flashTime = FLASH_TIME;
      flash.position.copy(model.muzzle);
      flash.geometry = flashes[Math.floor(Math.random() * flashes.length)];
      flash.rotation.z = Math.random() * Math.PI * 2;
      // Smaller down the sights, or it hides what is being shot at.
      flash.scale.setScalar((arsenal.current === 0 ? 1 : 0.75) * (0.8 + Math.random() * 0.45) * (1 - 0.6 * ctx.player.aim));
      flash.visible = true;
      this.muzzleWorld(light.position);
      light.intensity = 11;
    },
    muzzleWorld(out: THREE.Vector3): THREE.Vector3 {
      return out.copy(models[arsenal.current].muzzle).applyMatrix4(gun.matrixWorld);
    },
    clear(): void {
      flashTime = kick = kickSpeed = sprint = bob = 0;
      flash.visible = false;
      light.intensity = 0;
      sway.set(0, 0);
      lastYaw = ctx.player?.yaw ?? 0;
      lastPitch = ctx.player?.pitch ?? 0;
    },
    hide(): void {
      this.clear();
      root.visible = false;
    },
    dispose(): void {
      ctx.scene.remove(root, light);
      for (const m of models) {
        m.body.dispose();
        m.magazine.dispose();
      }
      for (const g of flashes) g.dispose();
      lit.dispose();
      flashMaterial.dispose();
      light.dispose();
    },
  };
}
export type ViewModel = ReturnType<typeof createViewModel>;
