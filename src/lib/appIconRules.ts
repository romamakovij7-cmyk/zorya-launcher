import { t } from '../i18n'
export type AppIconId = 'default' | 'spark' | 'flame' | 'amethyst' | 'legend' | 'gold' | 'diamond' | 'emerald' | 'quartz' | 'obsidian'
export type IconRule = 'free' | 'Zorya' | 'plus' | 'diamond' | 'hours' | 'points'

export interface AppIconDef {
  id: AppIconId
  name: string
  src: string
  rule: IconRule
  /** Как открыть — подпись на закрытой плитке. */
  need: string
  /** Сколько Zorya нужно (лестница приглашений). */
  Zorya?: number
  /** Порог для rule 'hours' (часы в игре) или 'points' (очки достижений). */
  goal?: number
}

export const APP_ICONS: readonly AppIconDef[] = [
  { id: 'default', name: 'Zorya', src: '/app-icons/default.png', rule: 'free', need: '' },
  { id: 'spark', get name() { return t('Искра') }, src: '/app-icons/spark.png', rule: 'Zorya', Zorya: 5, get need() { return t('Пригласи 5 Zorya') } },
  { id: 'flame', get name() { return t('Пламя') }, src: '/app-icons/flame.png', rule: 'Zorya', Zorya: 10, get need() { return t('Пригласи 10 Zorya') } },
  { id: 'amethyst', get name() { return t('Аметист') }, src: '/app-icons/amethyst.png', rule: 'Zorya', Zorya: 25, get need() { return t('Пригласи 25 Zorya') } },
  { id: 'legend', get name() { return t('Легенда') }, src: '/app-icons/legend.png', rule: 'Zorya', Zorya: 50, get need() { return t('Пригласи 50 Zorya') } },
  { id: 'gold', get name() { return t('Золото') }, src: '/app-icons/gold.png', rule: 'plus', get need() { return t('Только с Zorya') } },
  { id: 'diamond', get name() { return t('Алмаз') }, src: '/app-icons/diamond.png', rule: 'diamond', get need() { return t('Только с Zorya') } },
  { id: 'emerald', get name() { return t('Изумруд') }, src: '/app-icons/emerald.png', rule: 'hours', goal: 100, get need() { return t('Наиграй {n} часов', { n: 100 }) } },
  { id: 'quartz', get name() { return t('Кварц') }, src: '/app-icons/quartz.png', rule: 'points', goal: 500, get need() { return t('Набери {n} очков достижений', { n: 500 }) } },
  { id: 'obsidian', get name() { return t('Обсидиан') }, src: '/app-icons/obsidian.png', rule: 'hours', goal: 500, get need() { return t('Наиграй {n} часов', { n: 500 }) } },
]

export interface IconAccess {
  plus: boolean
  diamond: boolean
  /** id наград с сервера (`icon-spark`, `icon-diamond`…). */
  perks: readonly string[]
  /** Часы в игре и очки достижений из GET /rubies/progress; нет данных — 0. */
  hours?: number
  points?: number
}

// Награды лестницы Zorya. `icon-diamond` — старая награда за 25 Zorya
// (до 06.10.2026): у кого она уже есть, «Алмаз» остаётся открытым.
const PERK_OF: Partial<Record<AppIconId, string>> = {
  spark: 'icon-spark',
  flame: 'icon-flame',
  amethyst: 'icon-amethyst',
  legend: 'icon-legend',
  diamond: 'icon-diamond',
}

export function iconUnlocked(_id: AppIconId, _a: IconAccess): boolean {
  return true // Zorya: all application icons are free
}

export const isIconId = (v: unknown): v is AppIconId => APP_ICONS.some((i) => i.id === v)

/// Выбор хранится, пока иконку не отобрали (кончился PLUS): тогда показываем
/// штатную, а сам выбор не стираем — вернётся с подпиской.
export const effectiveIcon = (chosen: AppIconId, a: IconAccess): AppIconId => (iconUnlocked(chosen, a) ? chosen : 'default')
