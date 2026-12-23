/** Shared swing: `aSway` = reach in metres (xyz) and phase. One slow beat with a smaller one on top. */
export const SWAY_GLSL = `vec3 swayBy(vec4 s, float t) { return s.xyz * (sin(t * 1.15 + s.w) + 0.35 * sin(t * 2.7 + s.w * 1.7)); }`;

