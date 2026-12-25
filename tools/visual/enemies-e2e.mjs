// Drives the built game: 3 simulated minutes of enemies, then pose and fight screenshots.
//   node tools/visual/enemies-e2e.mjs [screenshot-dir] [--shots-only|--soak-only]   (run `npm run build` first)
import { mkdirSync } from 'node:fs';
import { preview } from 'vite';
import { launchBrowser } from './server.mjs';

const PORT = 4192;
const args = process.argv.slice(2);
const out = args.find((a) => !a.startsWith('--')) ?? 'shots/enemies';
mkdirSync(out, { recursive: true });
const server = await preview({ preview: { port: PORT, strictPort: true, host: '127.0.0.1' }, logLevel: 'warn' });
const browser = await launchBrowser();
let failures = 0;
const check = (ok, label, detail = '') => {
  if (!ok) failures++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}${detail !== '' ? `  (${detail})` : ''}`);
};

try {
  const context = await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(`http://127.0.0.1:${PORT}/?menu=0&q=low`);
  await page.waitForFunction(() => window.__game?.ready || window.__game?.error, null, { timeout: 300000 });
  const cdp = await context.newCDPSession(page);
  await page.waitForFunction(() => window.__game.ctx.enemies.navReady, null, { timeout: 300000 });

  await page.evaluate(() => {
    const g = window.__game, { ctx } = g;
    // Rendering is what is slow without a GPU: skipped while soaking.
    const render = ctx.pipeline.render.bind(ctx.pipeline);
    window.__render = render;
    ctx.pipeline.render = () => {};
    const s = window.__soak = { air: false, airHits: 0, airShots: 0, airDamage: 0, hits: 0, shots: 0, warns: 0, most: 0, inside: 0, water: 0, through: 0, stuck: 0, states: {}, seen: {}, spawns: [], kills: 0, track: new Map() };
    const hurt = ctx.player.hurt.bind(ctx.player);
    ctx.player.hurt = (n, from) => { s.hits++; if (s.air) { s.airHits++; s.airDamage += n; } hurt(n, from); ctx.player.health = 100; };
    ctx.events.on('weapon:fire', (e) => { if (!e.byPlayer) { s.shots++; if (s.air) s.airShots++; } });
    ctx.events.on('enemy:warn', () => s.warns++);
  });

  const standins = () => page.evaluate(() => window.__game.ctx.level.root.getObjectByName('standins')?.visible);
  check(!(await standins()), 'stand-ins hidden while playing');
  const shot = await context.newPage();
  await shot.goto(`http://127.0.0.1:${PORT}/?shot=dock-fight&q=low`);
  await shot.waitForFunction(() => window.__game?.ready, null, { timeout: 300000 });
  const still = await shot.evaluate(() => {
    const g = window.__game;
    for (let i = 0; i < 30; i++) g.engine.step(1 / 60);
    return { alive: g.ctx.enemies.aliveCount, standins: g.ctx.level.root.getObjectByName('standins')?.visible };
  });
  check(still.alive === 0, 'a shot has no enemies', JSON.stringify(still));
  await shot.close();

  const soak = (area, seconds) => page.evaluate(([area, seconds]) => {
    const g = window.__game, { ctx } = g, s = window.__soak;
    const V = ctx.camera.position.constructor;
    // 'perch': on top of containers and the hut, where no path leads.
    const perches = [[18.1, 4.15, 13.4], [28, 5.5, 5], [4.9, 5.75, -9.6]].map(([x, y, z]) => ({ position: new V(x, y, z) }));
    // 'fly-<m>': hovering and swooping that high over the dock, the foredeck and the shore.
    const height = area.startsWith('fly-') ? Number(area.slice(4)) : 0;
    const over = [[23, 6], [0, -18], [26, -32]];
    const spots = height ? [] : area === 'perch' ? perches : [...ctx.level.pickupPoints, ...ctx.level.coverPoints].filter((p) => p.area === area);
    const hit = { hit: false, distance: 0, point: new V(), normal: new V(), surface: 'metal' };
    const at = new V(), dir = new V(), down = new V(0, -1, 0);
    if (area === 'perch' || height) {
      ctx.enemies.clear();
      for (const e of ctx.level.enemySpawns.filter((e) => e.area === 'dock')) ctx.enemies.spawn(e, { alerted: true });
    }
    s.air = height > 0;
    let spot = 0;
    const move = () => {
      const p = spots[(spot++ * 3) % spots.length].position;
      ctx.player.teleport(p, Math.atan2(p.x - 10, p.z + 15) + (spot % 3) - 1);
    };
    for (let i = 0; i < seconds * 60; i++) {
      if (height) {
        // Ten seconds over each place: still for the first half, then swooping at 8 m/s.
        const [x, z] = over[(i / 600 | 0) % over.length], t = (i % 600) / 60 - 5;
        const dz = t > 0 ? 8 * Math.sin(t) : 0;
        ctx.player.position.set(x, height, z + dz);
        ctx.player.velocity.set(0, 0, t > 0 ? 8 * Math.cos(t) : 0);
      } else if (i % 420 === 0) move();
      // Turning, so enemies are sometimes behind.
      ctx.player.yaw += 0.006;
      // A shot every few seconds, a sprinting step now and then, and one enemy killed every 9 s.
      if (i % 300 === 150) ctx.events.emit('weapon:fire', { weapon: 'rifle', origin: ctx.player.eye, dir: down, end: ctx.player.position, byPlayer: true });
      if (i % 40 === 0) ctx.events.emit('player:footstep', { surface: 'metal', sprinting: (i / 600 | 0) % 2 === 0 });
      if (i % 540 === 500) {
        const t = ctx.enemies.targets.find((t) => t.alive);
        if (t) { ctx.enemies.damage(t.id, 60, false, t.chest, dir.set(1, 0, 0)); ctx.enemies.damage(t.id, 60, true, t.head, dir); s.kills++; }
      }
      // Jumping now and then, high ones.
      if (i % 200 === 100 && ctx.player.grounded && !height) ctx.player.velocity.y = 9;
      g.engine.step(1 / 60);
      s.most = Math.max(s.most, ctx.enemies.aliveCount);
      if (i % 6) continue;
      for (const e of ctx.enemies.debug()) {
        if (!e.alive) continue;
        s.states[e.state] = (s.states[e.state] ?? 0) + 1;
        if (!s.seen[e.id]) {
          s.seen[e.id] = area;
          if (area !== 'perch' && !height) s.spawns.push(Math.hypot(e.x - ctx.player.position.x, e.y - ctx.player.position.y, e.z - ctx.player.position.z));
        }
        const prev = s.track.get(e.id);
        at.set(e.x, e.y + 1.05, e.z);
        let near = 9;
        for (let k = 0; k < 8; k++) {
          dir.set(Math.cos((k * Math.PI) / 4), 0, Math.sin((k * Math.PI) / 4));
          if (ctx.collision.raycast(at, dir, 2, hit)) near = Math.min(near, hit.distance);
        }
        if (near < 0.05) s.inside++;
        if (!ctx.collision.raycast(at, down, 4, hit) || hit.surface === 'water') s.water++;
        if (prev && !ctx.collision.lineOfSight(prev.p, at)) s.through++;
        const idle = e.moving && e.speed < 0.15 ? (prev?.idle ?? 0) + 0.1 : 0;
        if (idle > 2) s.stuck++;
        s.track.set(e.id, { p: at.clone(), idle });
      }
    }
  }, [area, seconds]);

  const heap = async () => {
    await cdp.send('HeapProfiler.collectGarbage');
    return page.evaluate(() => performance.memory.usedJSHeapSize / 1e6);
  };

  if (!args.includes('--shots-only')) {
    const heaps = [];
    // 3 simulated minutes, every area, the shore and dock twice.
    for (const [area, seconds] of [['aft', 10], ['foredeck', 35], ['bridge', 25], ['dock', 40], ['shore', 40], ['foredeck', 15], ['dock', 15], ['perch', 30], ['fly-6', 30], ['fly-12', 30], ['fly-20', 30]]) {
      const t = Date.now();
      await soak(area, seconds);
      heaps.push(await heap());
      const n = await page.evaluate(() => ({ alive: window.__game.ctx.enemies.aliveCount, total: Object.keys(window.__soak.seen).length }));
      console.log(`     ${area}: ${seconds}s in ${((Date.now() - t) / 1000).toFixed(0)}s wall, alive ${n.alive}, seen ${n.total}, heap ${heaps.at(-1).toFixed(1)} MB`);
    }
    const s = await page.evaluate(() => ({ ...window.__soak, track: undefined }));
    console.log(`     states ${JSON.stringify(s.states)}`);
    console.log(`     shots ${s.shots}, hits ${s.hits}, warnings ${s.warns}, kills ${s.kills}`);
    check(s.airShots > 20 && s.airHits > 0, 'they keep shooting at a flyer', `${s.airShots} shots, ${s.airHits} hits`);
    check(s.airDamage / 90 <= 5, 'and hurt it gently', `${(s.airDamage / 90).toFixed(2)} dps`);
    check(Object.keys(s.seen).length >= 10, 'groups arrived', Object.keys(s.seen).length);
    check(s.spawns.every((d) => d >= 14.9), 'none appeared within 15 m', Math.min(...s.spawns).toFixed(1));
    check(s.most <= 9, 'at most 9 active', s.most);
    check(s.inside === 0, 'no enemy inside geometry', s.inside);
    check(s.water === 0, 'no enemy over water or the void', s.water);
    check(s.through === 0, 'no enemy passed through anything', s.through);
    check(s.stuck === 0, 'none stuck over 2 s', s.stuck);
    check(s.shots > 20 && s.hits > 0, 'they fought', `${s.shots} shots, ${s.hits} hits`);
    check(Math.max(...heaps) - heaps[1] < 8, 'heap steady', heaps.map((h) => h.toFixed(1)).join(' '));
  }

  if (!args.includes('--soak-only')) {
    /** Puts up to five figures in front of a camera with the given poses, and takes the picture. */
    const stage = async (name, poses) => {
      const info = await page.evaluate((poses) => {
        const g = window.__game, { ctx } = g, api = ctx.enemies, V = ctx.camera.position.constructor;
        g.engine.frozen = true;
        api.clear();
        const standin = ctx.level.root.getObjectByName('standins');
        if (standin) standin.visible = false;
        const base = [20.2, 1.6, 7.0];
        poses.forEach((o, i) => {
          const z = base[2] + (i - (poses.length - 1) / 2) * 1.35;
          api.spawn({ position: new V(base[0], base[1], z), yaw: Math.PI / 2, area: 'dock' });
          const a = api.world.agents[i], p = a.pose, x = p.position.x, y = p.position.y, pz = p.position.z;
          // Facing the camera a little to one side.
          p.yaw = Math.PI / 2 + (o.turn ?? 0.45);
          const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw), rx = Math.cos(p.yaw), rz = -Math.sin(p.yaw);
          p.feet.forEach((foot, k) => {
            const s = k ? 0.15 : -0.15, f = (o.stride ?? 0.1) * (k ? 1 : -1);
            foot.set(x + rx * s + fx * f, y + (k ? 0 : (o.lift ?? 0)), pz + rz * s + fz * f);
          });
          Object.assign(p, o.set);
          if (o.fall !== undefined) { p.dead = o.fall; p.fall.set(-fx, 0, -fz); }
        });
        api.redraw();
        ctx.camera.position.set(16.3, 2.9, 7);
        ctx.camera.lookAt(20.2, 2.4, 7);
        ctx.camera.fov = 48;
        ctx.camera.updateProjectionMatrix();
        ctx.pipeline.render = window.__render;
        ctx.renderer.info.reset();
        g.engine.step(0);
        const meshes = ctx.scene.getObjectByName('enemies').children.filter((m) => m.visible);
        const tris = meshes.reduce((n, m) => n + m.count * (m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3, 0);
        return { draws: meshes.length, tris, calls: g.stats().calls };
      }, poses);
      await page.screenshot({ path: `${out}/${name}.png` });
      return info;
    };
    const a = await stage('poses-a', [
      { stride: 0.32, lift: 0.08 }, { stride: 0.55, lift: 0.22, set: { run: 1 } }, { set: { crouch: 1 }, stride: 0.25 },
      { set: { aim: 1 }, stride: 0.22 }, { set: { aim: 1, recoil: 1 }, stride: 0.22, turn: 0.05 },
    ]);
    await stage('poses-b', [{ set: { flinch: 1 } }, { set: { stagger: 1 } }, { fall: 0.4, turn: 1.3 }, { fall: 2, turn: -1.3 }, { turn: 1.55, set: { aim: 1, aimPitch: 1.3 } }]);
    check(a.draws <= 10 && a.tris < 9000, 'five bodies within budget', `${a.draws} draws, ${a.tris} triangles, frame ${a.calls} calls`);

    // Walking and running seen from the side, a few moments apart: one strip per speed.
    for (const speed of [1.5, 2.9, 4.3]) {
      for (let frame = 0; frame < 4; frame++) {
        await page.evaluate(([speed, frame]) => {
          const g = window.__game, { ctx } = g, api = ctx.enemies, V = ctx.camera.position.constructor;
          const a0 = () => api.world.agents[0];
          if (frame === 0) {
            ctx.pipeline.render = () => {};
            g.engine.frozen = false;
            api.clear();
            ctx.player.teleport(new V(5.2, 3.2, 13), 0);
            api.spawn({ position: new V(20.2, 1.6, 12), yaw: 0, area: 'dock' });
            const a = a0();
            Object.defineProperty(a, 'speed', { configurable: true, get: () => speed, set: () => {} });
          }
          // Held to a straight line, whatever it would rather do.
          for (let i = 0; i < (frame ? 7 : 60); i++) {
            const a = a0();
            a.thinkAt = Infinity;
            a.wantYaw = 0;
            a.wantAim = 0;
            a.path.pts.set([20.2, 1.6, -4]);
            a.path.n = 1;
            a.path.i = 0;
            a.moving = true;
            g.engine.step(1 / 60);
          }
          g.engine.frozen = true;
          const p = a0().pose.position;
          ctx.camera.position.set(p.x + 3.2, p.y + 1.1, p.z);
          ctx.camera.lookAt(p.x, p.y + 0.95, p.z);
          ctx.camera.fov = 44;
          ctx.camera.updateProjectionMatrix();
          ctx.pipeline.render = window.__render;
          g.engine.step(0);
          g.engine.frozen = false;
          ctx.pipeline.render = () => {};
        }, [speed, frame]);
        await page.screenshot({ path: `${out}/gait-${speed}-${frame}.png` });
      }
      await page.evaluate(() => { delete window.__game.ctx.enemies.world.agents[0].speed; window.__game.ctx.enemies.world.agents[0].speed = 0; });
    }

    // A fight seen from each area.
    for (const [area, from, yaw] of [['foredeck', [5.2, 3.2, -4], 0.3], ['dock', [17.3, 1.6, 7], -Math.PI / 2], ['shore', [24, 1.7, -12], 0.05], ['bridge', [5.4, 3.2, 13], 0.05]]) {
      const r = await page.evaluate(([area, from, yaw]) => {
        const g = window.__game, { ctx } = g, api = ctx.enemies, V = ctx.camera.position.constructor;
        ctx.pipeline.render = () => {};
        g.engine.frozen = false;
        api.clear();
        const player = new V(...from);
        ctx.player.teleport(player, yaw);
        // Enemies of this area from where the director would take them, already alerted.
        const fwd = new V(-Math.sin(yaw), 0, -Math.cos(yaw));
        const pool = [...ctx.level.enemySpawns, ...ctx.level.coverPoints].filter((s) => {
          const d = s.position.clone().sub(player);
          return d.length() > 9 && d.length() < 30 && d.normalize().dot(fwd) > 0.8;
        });
        for (let i = 0; i < Math.min(4, pool.length); i++) api.spawn(pool[Math.floor((i * pool.length) / 4)], { alerted: true });
        // Wait for a moment with enemies in plain view, ideally one of them firing.
        const inSight = (a) => {
          const p = a.points.head.clone().project(ctx.camera);
          return a.alive && p.z < 1 && Math.abs(p.x) < 0.9 && Math.abs(p.y) < 0.9 && ctx.collision.lineOfSight(ctx.player.eye, a.points.head);
        };
        let look = yaw;
        for (let i = 0; i < 60 * 25; i++) {
          ctx.player.teleport(player, look);
          g.engine.step(1 / 60);
          // Turn to whoever can be seen, as a player would.
          const open = api.world.agents.filter((a) => a.alive && ctx.collision.lineOfSight(ctx.player.eye, a.points.head));
          const foe = open.find((a) => a.burst > 0) ?? open[0];
          if (foe) look = Math.atan2(player.x - foe.pose.position.x, player.z - foe.pose.position.z);
          ctx.camera.updateMatrixWorld();
          const seen = api.world.agents.filter(inSight);
          if (i > 90 && seen.length >= (i < 900 ? 2 : 1) && (seen.some((a) => a.burst > 0) || i > 1200)) break;
        }
        ctx.pipeline.render = window.__render;
        ctx.player.teleport(player, look);
        g.engine.step(1 / 60);
        return { inView: api.world.agents.filter(inSight).length, alive: api.aliveCount, calls: g.stats().calls, tris: g.stats().triangles };
      }, [area, from, yaw]);
      await page.screenshot({ path: `${out}/fight-${area}.png` });
      console.log(`     fight ${area}: ${r.alive} enemies, ${r.inView} in view, ${r.calls} calls, ${r.tris} triangles`);
    }
  }
  check(errors.length === 0, 'nothing thrown', errors.slice(0, 3).join(' | '));
} finally {
  await browser.close();
  await new Promise((r) => server.httpServer.close(r));
}
console.log(failures ? `${failures} failed` : 'all passed');
process.exit(failures ? 1 : 0);
