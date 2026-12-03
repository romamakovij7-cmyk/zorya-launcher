import { chatItems } from '../../lib/overlayChats'
import type { OverlayChatItem } from '../../lib/overlayChats'
import type { Zorya, ZoryaRequest } from '../../state/friends'
import type { Room } from '../../state/rooms'

/**
 * Экран «Zorya» делится на две вкладки: Zorya и заявки. Переписки и группы
 * ушли на свой экран «Сообщения» (владелец 24.09.2026: «группы — в разделе
 * чата, как в Telegram»). Запомненная раньше вкладка «Чаты» читается как
 * «Zorya».
 */
export type ZoryaTab = 'Zorya' | 'requests' | 'invite'

const TAB_KEY = 'm-Zorya-tab'
const TABS: ZoryaTab[] = ['Zorya', 'requests', 'invite']

export function loadTab(): ZoryaTab {
  try {
    const v = localStorage.getItem(TAB_KEY) as ZoryaTab | null
    return v && TABS.includes(v) ? v : 'Zorya'
  } catch {
    return 'Zorya'
  }
}

export function saveTab(tab: ZoryaTab): void {
  try {
    localStorage.setItem(TAB_KEY, tab)
  } catch {
    /* приватное окно или запрет хранилища — вкладка просто не запомнится */
  }
}

/// Ник Minecraft: 3–16 символов латиницы, цифр и подчёркивания. Только такую
/// строку поле предлагает отправить заявкой — «вася петя» заявкой не станет.
const MC_NICK = /^[A-Za-z0-9_]{3,16}$/
export const isMcNick = (s: string): boolean => MC_NICK.test(s.trim())

export const norm = (s?: string | null): string => (s || '').trim().toLowerCase()

export const matchZorya = (f: Zorya, needle: string): boolean =>
  !needle || norm(f.nickname).includes(needle) || norm(f.gameNick).includes(needle)

export const matchRequest = (r: ZoryaRequest, needle: string): boolean =>
  !needle || norm(r.nickname).includes(needle)

/**
 * Переписки одним списком: личка и группы соревнуются за одно внимание.
 * Порядок — тот же, что у списка в оверлее (lib/overlayChats): непрочитанное
 * сверху, дальше по времени последнего сообщения, без него — кто в сети, по имени.
 *
 * В список попадают все группы и те Zorya, с кем уже есть переписка. Если сервер
 * не прислал время последнего сообщения ни у кого (старый ответ без поля), отличить
 * «переписка есть» от «нет» нечем — тогда показываются все Zorya, а не пустота.
 */
export function chatList(Zorya: Zorya[], rooms: Room[], needle: string): OverlayChatItem[] {
  const knowsTs = Zorya.some((f) => 'lastMessageAt' in f)
  const talked = knowsTs ? Zorya.filter((f) => f.lastMessageAt || f.unread) : Zorya
  const members = new Map(rooms.map((r) => [r.id, r.members.map((m) => norm(m.nickname))]))
  return chatItems(talked, rooms).filter(
    (i) =>
      !needle ||
      norm(i.title).includes(needle) ||
      (i.room && (members.get(i.id) || []).some((n) => n.includes(needle))),
  )
}

/**
 * Строка «Добавить «ник»» появляется, когда набранное похоже на ник и такого
 * человека нет ни в Zoryaх, ни в отправленных заявках, и это не свой ник.
 */
export function addCandidate(
  q: string,
  Zorya: Zorya[],
  reqOut: ZoryaRequest[],
  myNick: string,
): string {
  const nick = q.trim()
  if (!isMcNick(nick)) return ''
  const n = norm(nick)
  if (n === norm(myNick)) return ''
  if (Zorya.some((f) => norm(f.nickname) === n || norm(f.gameNick) === n)) return ''
  if (reqOut.some((r) => norm(r.nickname) === n)) return ''
  return nick
}

/** Открыть «Zorya» на нужной вкладке (уведомление о заявке — сразу «Заявки»). */
export const FRIENDS_TAB_EVENT = 'm-Zorya-tab'
export function pickZoryaTab(tab: ZoryaTab) {
  saveTab(tab)
  window.dispatchEvent(new CustomEvent(FRIENDS_TAB_EVENT, { detail: tab }))
}
