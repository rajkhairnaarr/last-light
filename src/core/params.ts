import type { LaunchParams, QualityTier } from './types';

export function readParams(search = location.search, hash = location.hash): LaunchParams {
  const p = new URLSearchParams(search);
  const q = p.get('q');
  // The phone link only passes a plain #name through, never a query string.
  const room = p.get('room') === 'test' || hash === '#test' ? 'test' : 'level';
  return {
    room,
    menu: p.get('menu') !== '0' && !p.has('shot') && room === 'level',
    shot: p.get('shot'),
    forceTouch: p.get('touch') === '1' || p.has('shot'),
    guns: p.has('guns'),
    quality: q === 'low' || q === 'medium' || q === 'high' ? (q as QualityTier) : null,
  };
}
