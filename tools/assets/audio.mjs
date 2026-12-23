// Any audio -> small mono AAC in an .m4a, which iOS Safari and Chrome both decode.
import { execFile } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';

const run = promisify(execFile);

export async function buildAudio(path, { bitrate = 64, sampleRate = 44100 } = {}) {
  const dir = await mkdtemp(join(tmpdir(), 'll-audio-'));
  const out = join(dir, 'out.m4a');
  try {
    await run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', path, '-vn', '-ac', '1',
      '-ar', String(sampleRate), '-c:a', 'aac', '-b:a', `${bitrate}k`, '-map_metadata', '-1',
      '-fflags', '+bitexact', '-flags:a', '+bitexact', '-movflags', '+faststart', out]);
    return await readFile(out);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}
