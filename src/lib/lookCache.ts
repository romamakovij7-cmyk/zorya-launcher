import { idbGet, idbSet } from './idbCache'
import type { LookSkin } from './lobbySkin'
import { textureSource } from './textureSource'
import { hasTauri, tauri } from '../ipc/tauri'

const KEY = 'lobby-look:v1:'
const MAX_AGE_MS = 30 * 86_400_000

interface DiskLook {
  skin?: string
  slim?: boolean
  cape?: string | null
  items?: unknown[]
}

const isData = (u: string | null | undefined): u is string => !!u && /^data:image\//i.test(u)

/** The WebView cache lives inside the install folder, which an updater replaces. */
function disk(): ReturnType<typeof tauri> {
  return hasTauri() ? tauri() : null
}

async function diskLook(nick: string): Promise<DiskLook | null> {
  const bridge = disk()
  if (!bridge) return null
  const all = await bridge.core.invoke<Record<string, DiskLook>>('zorya_get_look').catch(() => null)
  return (all && all[nick]) || null
}

function diskKeep(nick: string, patch: DiskLook): void {
  const bridge = disk()
  if (bridge) void bridge.core.invoke('zorya_keep_look', { nick, look: patch }).catch(() => {})
}

export async function keptLookSkin(nick: string): Promise<LookSkin | null> {
  const saved = await diskLook(nick).catch(() => null)
  if (saved && isData(saved.skin)) {
    return { skin: saved.skin, slim: !!saved.slim, cape: isData(saved.cape) ? saved.cape : null }
  }
  try {
    const row = await idbGet<LookSkin>(KEY + nick)
    if (!row || Date.now() - row.at > MAX_AGE_MS) return null
    const v = row.value
    return v && isData(v.skin) ? { skin: v.skin, slim: !!v.slim, cape: isData(v.cape) ? v.cape : null } : null
  } catch {
    return null
  }
}

export async function keepLookSkin(nick: string, look: LookSkin): Promise<void> {
  const [skin, cape] = await Promise.all([textureSource(look.skin), look.cape ? textureSource(look.cape) : null])
  if (!isData(skin)) return
  const kept = { skin, slim: look.slim, cape: isData(cape) ? cape : null }
  diskKeep(nick, { skin: kept.skin, slim: kept.slim, cape: kept.cape })
  await idbSet<LookSkin>(KEY + nick, kept)
}

const OUTFIT_KEY = 'lobby-outfit:v1:'

/**
 * Вещи последнего образа по нику: первый кадр лобби до ответа сети встаёт уже одетым, а не голым
 * скином (04.11.2026: «при перезапуске первым кадром голый персонаж»). Вещи — как их собрала
 * сцена (карточка каталога и текстура варианта); любой сбой — просто «вещей нет».
 */
export async function keptLookOutfit<T>(nick: string): Promise<T[]> {
  const saved = await diskLook(nick).catch(() => null)
  if (saved && Array.isArray(saved.items)) return saved.items as T[]
  try {
    const row = await idbGet<T[]>(OUTFIT_KEY + nick)
    if (!row || Date.now() - row.at > MAX_AGE_MS) return []
    return Array.isArray(row.value) ? row.value : []
  } catch {
    return []
  }
}

export function keepLookOutfit<T>(nick: string, items: T[]): Promise<void> {
  diskKeep(nick, { items: items as unknown[] })
  return idbSet<T[]>(OUTFIT_KEY + nick, items).catch(() => {})
}
