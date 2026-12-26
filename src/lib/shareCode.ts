/**
 * Reversible scrambling for ids that travel in share links. It is not encryption:
 * it only stops a link from showing the answer at a glance.
 */
const SEED = 0x43495459;

function keyByte(index: number): number {
  let t = (SEED + index * 0x9e3779b1) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) & 0xff;
}

const checksum = (bytes: number[]) => bytes.reduce((sum, byte, i) => (sum * 31 + byte + i) & 0xff, 7);

export function scramble(text: string): string {
  const bytes = Array.from(new TextEncoder().encode(text));
  const payload = [checksum(bytes), ...bytes].map((byte, i) => byte ^ keyByte(i));
  return btoa(String.fromCharCode(...payload))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

/** Returns null for anything `scramble` did not produce. */
export function unscramble(code: string): string | null {
  try {
    const binary = atob(code.replace(/-/g, '+').replace(/_/g, '/'));
    const [sum, ...bytes] = Array.from(binary, (char, i) => char.charCodeAt(0) ^ keyByte(i));
    if (sum !== checksum(bytes)) return null;
    return new TextDecoder('utf-8', { fatal: true }).decode(new Uint8Array(bytes));
  } catch {
    return null;
  }
}
