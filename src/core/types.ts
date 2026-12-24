import type * as THREE from 'three';

/* ---------- systems ---------- */
export interface System {
  readonly name: string;
  readonly runsWhenPaused?: boolean;
  init?(): void | Promise<void>;
  fixedUpdate?(dt: number): void;
  update?(dt: number): void;
  resize?(cssWidth: number, cssHeight: number): void;
  dispose?(): void;
}

/* ---------- input ---------- */
export type Action = 'fire' | 'aim' | 'reload' | 'crouch' | 'jump' | 'swap' | 'pause' | 'debug';

export interface InputState {
  /** Strafe right (+x) and forward (+y), length 0..1. */
  readonly move: THREE.Vector2;
  sprint: boolean;
  /** Look delta in radians accumulated since last taken: x = yaw right, y = pitch up. */
  readonly look: THREE.Vector2;
  /** True while held. `aim` and `crouch` are already resolved to on/off when their button is a toggle. */
  held(action: Action): boolean;
  /** True once per press. */
  consume(action: Action): boolean;
  /** Turns a toggled `aim` or `crouch` off, for example when a slide ends. */
  clearToggle?(action: 'aim' | 'crouch'): void;
  /** Last device used. Drives touch-control visibility and aim assist. */
  device: 'touch' | 'mouse';
  /** Releases everything. Called on pause, blur and rotation. */
  reset(): void;
}

/* ---------- collision ---------- */
export type Surface = 'metal' | 'rock' | 'wood' | 'concrete' | 'water' | 'flesh' | 'glass';

export interface Collider {
  /** World-space geometry. Position attribute required, index optional. */
  geometry: THREE.BufferGeometry;
  surface: Surface;
  /** Blocks the player only (rails, map bounds). Bullets and sight pass through. */
  playerOnly?: boolean;
}

export interface RayHit {
  hit: boolean;
  distance: number;
  readonly point: THREE.Vector3;
  readonly normal: THREE.Vector3;
  surface: Surface;
}

export interface CapsuleMove {
  /** Feet position, updated in place. */
  readonly position: THREE.Vector3;
  /** Updated in place (sliding, landing, ceilings). */
  readonly velocity: THREE.Vector3;
  radius: number;
  height: number;
  /** In: was grounded. Out: is grounded. */
  grounded: boolean;
  readonly groundNormal: THREE.Vector3;
  groundSurface: Surface;
}

export interface CollisionWorld {
  build(colliders: readonly Collider[]): void;
  /** `dir` must be normalised. Writes into `out`, returns out.hit. */
  raycast(origin: THREE.Vector3, dir: THREE.Vector3, maxDistance: number, out: RayHit): boolean;
  /** True when nothing bullet-blocking lies between a and b. */
  lineOfSight(a: THREE.Vector3, b: THREE.Vector3): boolean;
  moveCapsule(body: CapsuleMove, dt: number): void;
}

/* ---------- player ---------- */
export interface PlayerState {
  /** Feet position. */
  readonly position: THREE.Vector3;
  readonly velocity: THREE.Vector3;
  /** Eye position after crouch and bob, before recoil and shake. */
  readonly eye: THREE.Vector3;
  yaw: number;
  pitch: number;
  grounded: boolean;
  crouching: boolean;
  sprinting: boolean;
  /** 0 hip .. 1 fully aimed. Written by the weapon system. */
  aim: number;
  /** View offsets in radians added on top of yaw and pitch. Written by the weapon system. */
  readonly recoil: THREE.Vector2;
  health: number;
  maxHealth: number;
  alive: boolean;
  teleport(position: THREE.Vector3, yaw: number, pitch?: number): void;
  /** The only way to hurt the player. Emits player:damage and, at zero, player:death. */
  hurt(amount: number, from: THREE.Vector3): void;
  /** Full health, alive again. Emits player:respawn. Does not move the player. */
/** In free flight, and a way to start in it. */
  flying?: boolean;
  soar?(): void;
  /** Thrown through the air along a unit direction; the speed (m/s) dies away over a few seconds. */
  fling?(along: THREE.Vector3, speed: number): void;
  /** The sword's charge: straight along a unit direction at a fixed speed for so long, whatever the stick says. Nothing hurts meanwhile. */
  charge?(along: THREE.Vector3, speed: number, seconds: number): void;
  readonly charging?: boolean;
  revive(): void;
}

/* ---------- things that can be shot ---------- */
export interface TargetHit {
  id: number;
  distance: number;
  readonly point: THREE.Vector3;
  readonly normal: THREE.Vector3;
  headshot: boolean;
}
/** Live view of one target, for aim assist and hit feedback. Vectors are updated in place. */
export interface TargetView {
  readonly id: number;
  /** Middle of the chest. */
  readonly chest: THREE.Vector3;
  readonly head: THREE.Vector3;
  readonly velocity: THREE.Vector3;
  alive: boolean;
}
/** Enemies are one provider, the test room's moving targets another. */
export interface TargetProvider {
  readonly targets: readonly TargetView[];
  /** Nearest target along the ray. Ignores walls: the caller compares with the collision ray. Writes `out`. */
  raycast(origin: THREE.Vector3, dir: THREE.Vector3, maxDistance: number, out: TargetHit): boolean;
  /** Applies damage and emits enemy:hit. */
  damage(id: number, amount: number, headshot: boolean, point: THREE.Vector3, dir: THREE.Vector3): void;
}

/* ---------- enemies ---------- */
export interface EnemiesApi extends TargetProvider {
  readonly aliveCount: number;
  /**
   * Returns the enemy id, or -1 when the maximum of active enemies is reached. Also -1 until the
   * walkable graph is built (a second or so from the start): nothing is queued, ask again.
   */
  spawn(at: SpawnPoint, options?: { route?: PatrolRoute; alerted?: boolean; health?: number; heavy?: boolean }): number;
  clear(): void;
  hunt?(): void;
}

/* ---------- weapons ---------- */
export interface WeaponView { id: string; name: string; magazine: number; magazineSize: number; reserve: number }
export interface WeaponsApi {
  readonly list: readonly WeaponView[];
  current: number;
  readonly reloading: boolean;
  /** 0..1 while reloading. */
  readonly reloadProgress: number;
  /** Current cone half-angle in radians, for the crosshair. */
  readonly spread: number;
  addAmmo(fraction: number): void;
  /** Full ammo, first weapon, no reload running. */
  reset(): void;
  /** The sword is the weapon: no ammunition, no aiming, no reload, nothing to swap to. */
  readonly blade?: boolean;
  /** With the sword: whoever the next attack would go for. */
  readonly aimed?: TargetView | null;
}

/* ---------- saved progress ---------- */
export interface SaveData {
  version: 1;
  /** Highest checkpoint reached in the unfinished run, or -1. */
  checkpoint: number;
  runTime: number;
  /** Robots destroyed in the unfinished run. */
  runKills: number;
  bestTime: number | null;
  totalKills: number;
  completions: number;
}
export interface SaveStore {
  readonly data: Readonly<SaveData>;
  update(patch: Partial<Omit<SaveData, 'version'>>): void;
  /** Forgets the unfinished run, keeps records. */
  clearRun(): void;
}

/* ---------- the run ---------- */
/** idle: menu and test rooms. ready: before a wave. clear: after one. escape: to the boat. roam: free roam. */
export type RunStage = 'idle' | 'ready' | 'fight' | 'clear' | 'escape' | 'roam';
export interface RunState {
  stage: RunStage;
  /** Free roam: no objectives, no damage, no end to the ammunition, nothing saved. */
  roam: boolean;
  /** Counted from 0. */
  wave: number;
  readonly waves: number;
  /** Robots still to destroy in this wave. */
  left: number;
  kills: number;
  deaths: number;
  time: number;
  /** The message to show. `noteId` goes up with every new one. */
  title: string;
  line: string;
  noteId: number;
  /** Where the fight or the boat is. */
  readonly area: THREE.Vector3;
}

/* ---------- level ---------- */
export type HeroViewId =
  | 'spawn' | 'foredeck-entrance' | 'foredeck-fight' | 'dock-entrance'
  | 'dock-fight' | 'shore-entrance' | 'shore-fight' | 'extraction';

export interface HeroView {
  id: HeroViewId;
  title: string;
  /** Eye position. Must be reachable by the player. */
  position: [number, number, number];
  /** Point looked at. */
  target: [number, number, number];
  /** Vertical FOV in degrees. Omit to use the setting. */
  fov?: number;
  /** The one thing this frame is about, for the reviewer. */
  subject: string;
}

export type Area = 'aft' | 'foredeck' | 'bridge' | 'dock' | 'shore';

export interface CoverPoint {
  position: THREE.Vector3;
  /** Horizontal unit direction the cover protects from. */
  facing: THREE.Vector3;
  crouch: boolean;
  area: Area;
}
export interface SpawnPoint { position: THREE.Vector3; yaw: number; area: Area }
export interface PatrolRoute { points: THREE.Vector3[]; area: Area }

export interface LevelData {
  /** All visible static geometry. */
  root: THREE.Object3D;
  colliders: Collider[];
  playerSpawn: SpawnPoint;
  /** One per wave checkpoint. */
  checkpoints: SpawnPoint[];
  enemySpawns: SpawnPoint[];
  coverPoints: CoverPoint[];
  patrolRoutes: PatrolRoute[];
  pickupPoints: SpawnPoint[];
  /** Where the player boards. */
  extraction: { position: THREE.Vector3; radius: number };
  /** How far out the player may fly. A headwind slows them over the last metres; solid cliffs stop them sooner. */
  airspace?: { minX: number; maxX: number; minZ: number; maxZ: number };
  heroViews: HeroView[];
  /** The way out, for the closing scene. `move(null)` puts it back at its mooring. */
  boat?: { move(at: { x: number; z: number; yaw: number } | null): void };
  /** Water, mist, flags. Called every frame. `time` in seconds. */
  update?(time: number, dt: number): void;
  dispose?(): void;
}

/* ---------- look ---------- */
export interface LookParams {
  exposure: number;
  contrast: number;
  saturation: number;
  /** sRGB hex numbers. */
  shadowTint: number;
  highlightTint: number;
  hazeColor: number;
  /** 0..2, 1 = authored. */
  haze: number;
  grain: number;
  halation: number;
  vignette: number;
  /** Degrees west of -Z. */
  sunAzimuth: number;
  sunElevation: number;
}

export interface RenderPipeline {
  render(dt: number): void;
  resize(cssWidth: number, cssHeight: number, pixelScale: number): void;
  dispose(): void;
}

/* ---------- quality ---------- */
export type QualityTier = 'low' | 'medium' | 'high';
export interface QualityState {
  tier: QualityTier;
  /** Backing pixels per CSS pixel, after the tier cap and auto scaling. */
  pixelScale: number;
  auto: boolean;
  fps: number;
  frameMs: number;
  /** Frames per second the display allows: 30 when iOS caps the page. */
  displayHz: number;
  /** True for a few frames while the display is being timed: do not draw. */
  skipRender: boolean;
}

/* ---------- assets ---------- */
export type AssetGroup = 'first' | 'stream';
export interface AssetStore {
  /** Loads a manifest group. Progress is 0..1 by bytes. */
  loadGroup(group: AssetGroup, onProgress?: (fraction: number, label: string) => void): Promise<void>;
  /** Throws with a readable message if the id is unknown or not loaded. */
  texture(id: string): THREE.Texture;
  /** A fresh clone sharing geometry and materials. */
  model(id: string): THREE.Object3D;
  audio(id: string): ArrayBuffer;
  has(id: string): boolean;
}

/* ---------- settings ---------- */
export interface ButtonLayout { x: number; y: number }
export interface Settings {
  sensitivity: number;
  aimSensitivity: number;
  /** Vertical FOV in degrees. */
  fov: number;
  volume: number;
  brightness: number;
  quality: QualityTier | 'auto';
  buttonScale: number;
  buttonOpacity: number;
  /** Offsets from the default place, as fractions of the screen, by button id. */
  buttonOffsets: Record<string, ButtonLayout>;
  leftHanded: boolean;
  aimAssist: boolean;
  autoFire: boolean;
  gyro: boolean;
  vibration: boolean;
  showFps: boolean;
}
export interface SettingsStore {
  readonly values: Readonly<Settings>;
  set<K extends keyof Settings>(key: K, value: Settings[K]): void;
  reset(): void;
  /** Returns an unsubscribe function. */
  onChange(fn: (key: keyof Settings) => void): () => void;
}

/* ---------- events ---------- */
export interface GameEvents {
  'state': { phase: GamePhase; paused: boolean };
  'player:footstep': { surface: Surface; sprinting: boolean };
  'player:jump': Record<string, never>;
  'player:land': { surface: Surface; speed: number };
  'player:damage': { amount: number; from: THREE.Vector3 };
  'player:death': Record<string, never>;
  'player:respawn': Record<string, never>;
  'weapon:fire': { weapon: string; origin: THREE.Vector3; dir: THREE.Vector3; /** Where the shot stopped, for tracers. */ end: THREE.Vector3; byPlayer: boolean };
  'weapon:reload': { weapon: string; duration: number };
  'weapon:swap': { weapon: string };
  'weapon:empty': { weapon: string };
  /** `combo` counts 0, 1, 2 and round again. `charge`: it starts with a flight at a target. */
  'sword:swing': { combo: number; charge: boolean };
  'sword:hit': { point: THREE.Vector3; dir: THREE.Vector3; killed: boolean };
  'impact': { point: THREE.Vector3; normal: THREE.Vector3; surface: Surface };
  'enemy:hit': { id: number; headshot: boolean; killed: boolean; point: THREE.Vector3 };
  'enemy:warn': { id: number; position: THREE.Vector3 };
  'wave': { index: number; status: 'start' | 'clear' };
  'pickup': { kind: 'health' | 'ammo' };
  'quality': { tier: QualityTier; pixelScale: number };
}
/** Payload vectors are reused by emitters: copy them if you keep them past the handler. */
export interface EventBus {
  on<K extends keyof GameEvents>(type: K, fn: (e: GameEvents[K]) => void): () => void;
  emit<K extends keyof GameEvents>(type: K, e: GameEvents[K]): void;
}

/* ---------- state and context ---------- */
export type GamePhase = 'loading' | 'menu' | 'intro' | 'playing' | 'dead' | 'extraction' | 'won';
export interface GameState {
  phase: GamePhase;
  paused: boolean;
  setPhase(phase: GamePhase): void;
  setPaused(paused: boolean): void;
}

export interface LaunchParams {
  room: 'level' | 'test';
  shot: string | null;
  forceTouch: boolean;
  quality: QualityTier | null;
  /** False with ?menu=0, in shots and in the test room: go straight to playing. */
  menu: boolean;
  /** `?guns`: the rifle and pistol instead of the sword. */
  guns: boolean;
}

export interface GameContext {
  readonly canvas: HTMLCanvasElement;
  /** DOM layer above the canvas. pointer-events: none; children opt in. */
  readonly ui: HTMLElement;
  readonly renderer: THREE.WebGLRenderer;
  readonly scene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;
  readonly events: EventBus;
  readonly params: LaunchParams;
  readonly state: GameState;
  /** Simulation time in seconds. Stops while paused. */
  time: number;
  input: InputState;
  settings: SettingsStore;
  collision: CollisionWorld;
  player: PlayerState;
  level: LevelData;
  look: LookParams;
  /** Everything bullets and aim assist must know about. Providers add themselves. */
  readonly targets: TargetProvider[];
  weapons: WeaponsApi;
  enemies: EnemiesApi;
  run: RunState;
  /** Starts the waves over, from the saved checkpoint if there is one. With `roam`, free roam instead. */
  beginRun?(roam?: boolean): void;
  save: SaveStore;
  quality: QualityState;
  assets: AssetStore;
  pipeline: RenderPipeline;
}
