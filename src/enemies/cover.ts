import type * as THREE from 'three';
import type { CoverPoint } from '../core/types';

/**
 * How good a cover point is, or -Infinity when it cannot be used.
 * `hidden` says whether geometry actually blocks the threat's view of a body there.
 */
export function scoreCover(
  c: CoverPoint, self: THREE.Vector3, threat: THREE.Vector3, taken: boolean, hidden: () => boolean,
): number {
  if (taken) return -Infinity;
  const tx = threat.x - c.position.x, tz = threat.z - c.position.z;
  const range = Math.hypot(tx, tz);
  if (range > 40) return -Infinity;
  const protect = (c.facing.x * tx + c.facing.z * tz) / (range || 1);
  // A threat well above looks over walls whichever way they face: only what really hides counts.
  const above = threat.y - c.position.y > 1.5;
  // Right underneath is fine if there is something overhead.
  if (!above && range < 5) return -Infinity;
  if (!above && protect < 0.35) return -Infinity;
  const travel = Math.hypot(c.position.x - self.x, c.position.z - self.z) + Math.abs(c.position.y - self.y) * 3;
  if (travel > 28) return -Infinity;
  // Running past the player to reach cover is no cover at all.
  const toThreat = Math.hypot(threat.x - self.x, threat.z - self.z);
  const closing = Math.max(0, toThreat - range);
  const score = protect * 10 - travel * 0.45 - Math.abs(range - 14) * 0.3 - closing * 0.15;
  // The ray is the dear part, so it comes last.
  const covered = hidden();
  if (above && !covered) return -Infinity;
  return score + (covered ? 8 : -6);
}
