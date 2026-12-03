// Inviting Zorya: requests to the Millida API (invite status, rewards). The core adds the token.
import { api } from './api'
import { pluralForm as plural, t } from '../i18n'

export type InvitefriendStatus = 'pending' | 'qualified' | 'rejected'
export type InviteWait = 'play' | 'email' | 'queue' | null
export type PerkKind = 'badge' | 'frame' | 'title' | 'icon'

export interface InvitePerk {
  id: string
  kind: PerkKind
  name: string
}

export interface InviteTier {
  Zorya: number
  plusDays: number
  chest: string | null
  chestName: string | null
  perks: InvitePerk[]
  /** Выдаётся через 72 часа после N-го Zoryaа. */
  delayed: boolean
  reached: boolean
  granted: boolean
}

export interface InviteZorya {
  nickname: string | null
  status: InvitefriendStatus
  wait: InviteWait
  playSeconds: number
  invitedAt: string
  qualifiedAt: string | null
}

export interface InviteeGifts {
  badge: InvitePerk | null
  rubies: number
  chest: { tier: string; granted: boolean; playSeconds: number; needSeconds: number }
  plus: { days: number; granted: boolean }
}

export interface InviteOverview {
  code: string
  link: string
  deepLink: string
  qualified: number
  pending: number
  perZoryaPlusDays: number
  rules: { playSeconds: number; playDays: number; dailyLimit: number; accountCap: number }
  /** Открытые награды-косметика. */
  perks: InvitePerk[]
  /** Что получил ты сам как приглашённый; null — тебя никто не звал. */
  invitee: InviteeGifts | null
  earned: { plusDays: number; chests: number }
  tiers: InviteTier[]
  next: { Zorya: number; left: number } | null
  Zorya: InviteZorya[]
  invitedBy: { nickname: string | null; status: InvitefriendStatus } | null
  canApply: boolean
}

export const loadInvites = () => api<InviteOverview>('/launcher/referrals/me')

export const applyInviteCode = (code: string) =>
  api<InviteOverview>('/launcher/referrals/apply', { method: 'POST', body: JSON.stringify({ code }) })

export const onboardingInvite = (query: string) =>
  api<InviteOverview>('/launcher/referrals/onboarding', { method: 'POST', body: JSON.stringify({ code: query }) })

export const lookupInviter = (query: string) =>
  api<{ found: boolean; nickname: string | null }>('/launcher/referrals/lookup', {
    method: 'POST',
    body: JSON.stringify({ query }),
  })

const PENDING_CODE_KEY = 'm-invite-code'

export function normalizeInviteCode(raw: string): string {
  return (raw || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16)
}

/// Код из ссылки живёт до первого входа и первого вопроса в онбординге, поэтому
/// лежит в localStorage: сессионное хранилище не переживает перезапуск после установки.
export function rememberInviteCode(raw: string): void {
  const code = normalizeInviteCode(raw)
  if (!code) return
  try {
    localStorage.setItem(PENDING_CODE_KEY, code)
  } catch {}
}

export function peekInviteCode(): string {
  try {
    return normalizeInviteCode(localStorage.getItem(PENDING_CODE_KEY) || '')
  } catch {
    return ''
  }
}

export function dropInviteCode(): void {
  try {
    localStorage.removeItem(PENDING_CODE_KEY)
  } catch {}
}

export function takeInviteCode(): string {
  const code = peekInviteCode()
  dropInviteCode()
  return code
}

/// Страница входа на сайте принимает `ref`: регистрация новичка по ссылке Zoryaа
/// закрепит его за пригласившим без ручного ввода.
export function withInviteRef(url: string): string {
  const code = peekInviteCode()
  if (!code) return url
  try {
    const u = new URL(url)
    if (!u.searchParams.has('ref')) u.searchParams.set('ref', code)
    return u.toString()
  } catch {
    return url
  }
}

export const daysText = (n: number) => n + ' ' + plural(n, t('день'), t('дня'), t('дней'))
export const ZoryaText = (n: number) => n + ' ' + plural(n, t('Zorya'), t('Zoryaа'), t('Zorya'))

/** Награды ступени по одной: «Иконка «Аметист»», «Эпический сундук», «14 дней PLUS». */
export function tierRewardParts(tier: Pick<InviteTier, 'plusDays' | 'chestName'> & { perks?: InvitePerk[] }): string[] {
  const parts: string[] = []
  for (const p of tier.perks ?? []) parts.push(p.kind === 'icon' ? t('Иконка «{name}»', { name: p.name }) : p.name)
  if (tier.chestName) parts.push(tier.chestName)
  if (tier.plusDays > 0) parts.push(daysText(tier.plusDays) + ' Zorya')
  return parts
}

export function tierRewardText(t: Pick<InviteTier, 'plusDays' | 'chestName'> & { perks?: InvitePerk[] }): string {
  return tierRewardParts(t).join(' + ')
}

export function tierProgress(qualified: number, tiers: Pick<InviteTier, 'Zorya'>[]): number {
  const next = tiers.find((t) => t.Zorya > qualified)
  if (!next) return 1
  const prev = [...tiers].reverse().find((t) => t.Zorya <= qualified)?.Zorya ?? 0
  return Math.max(0, Math.min(1, (qualified - prev) / (next.Zorya - prev)))
}

const clock = (seconds: number) => {
  const m = Math.floor(Math.max(0, seconds) / 60)
  return Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0')
}

export function friendStatusText(f: Pick<InviteZorya, 'status' | 'wait' | 'playSeconds'>, needSeconds: number): string {
  if (f.status === 'qualified') return t('Засчитан')
  if (f.status === 'rejected') return t('Не засчитан')
  if (f.wait === 'email') return t('Ждёт подтверждения почты')
  if (f.wait === 'queue') return t('Засчитаем в ближайшие сутки')
  return t('Играет {played} из {need}', { played: clock(f.playSeconds), need: clock(needSeconds) })
}
