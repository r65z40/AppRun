// Dernière édition gardée dans le navigateur, pour l'afficher sans réseau (version web).
const KEY = 'titre.edition';

export async function saveOffline(s: string) {
  try { globalThis.localStorage?.setItem(KEY, s); } catch {}
}
export async function readOffline(): Promise<string | null> {
  try { return globalThis.localStorage?.getItem(KEY) ?? null; } catch { return null; }
}
