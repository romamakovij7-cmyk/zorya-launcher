import { horizonState } from '../ipc/commands'
import { hasTauri } from '../ipc/tauri'

/** Builds whose engine is Horizon. Kept in localStorage so the label survives a restart. */
const KEY = 'z-horizon-builds'
let names: Set<string> = new Set()
try {
  names = new Set(JSON.parse(localStorage.getItem(KEY) || '[]'))
} catch {
  names = new Set()
}
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify([...names]))
  } catch {
    /* private mode: the in-memory set still works for this session */
  }
}
export const markHorizon = (profile: string, on: boolean) => {
  if (on) names.add(profile)
  else names.delete(profile)
  save()
}
export const isHorizonProfile = (p?: { name: string } | null): boolean => !!p && names.has(p.name)

/** Read the real flag from the core for every 26.3 build on startup/refresh. */
export async function syncHorizonNames(profiles: { name: string; version: string }[]): Promise<void> {
  if (!hasTauri()) return
  for (const p of profiles) {
    if (p.version !== '26.3') continue
    try {
      const st = await horizonState(p.name)
      markHorizon(p.name, !!st.enabled)
    } catch {
      /* a build without the flag stays exactly as it was */
    }
  }
}
