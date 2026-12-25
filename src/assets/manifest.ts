import type { AssetGroup } from '../core/types';

export type AssetType = 'texture' | 'model' | 'audio';
export interface ManifestEntry {
  id: string;
  type: AssetType;
  /** Relative to the folder holding manifest.json. */
  url: string;
  bytes: number;
  group: AssetGroup;
  texture?: {
    colorSpace: 'srgb' | 'linear'; wrap: 'repeat' | 'clamp' | 'mirror'; anisotropy: number;
    /** 'planes': a WebP of four grey pictures, one per channel (link build). */
    layout?: 'planes';
  };
}
export interface Manifest { version: number; entries: ManifestEntry[] }

export function parseManifest(text: string): Manifest {
  const json = JSON.parse(text) as Manifest;
  if (!Array.isArray(json?.entries)) throw new Error('Asset list is damaged (assets/manifest.json has no entries).');
  return json;
}
