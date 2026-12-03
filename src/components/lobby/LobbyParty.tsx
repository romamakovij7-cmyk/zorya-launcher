import { useEffect, useState } from 'react'
import { Icon } from '../Icon'
import { Head } from '../Head'
import { ZoryaServer } from '../friends/FriendRow'
import { useZorya, loadZorya, unreadTotal } from '../../state/friends'
import { roomsUnreadTotal, useRooms } from '../../state/rooms'
import { useHasMillida } from '../../state/auth'
import type { Zorya } from '../../state/friends'
import { api, hasMillidaAccount } from '../../lib/api'
import { quickJoin } from '../../lib/joinServer'
import { rememberServerName } from '../../state/playStats'
import { setScreen, showToast } from '../../state/ui'
import { profileSlug } from '../../state/accounts'
import { copyText } from '../../lib/clipboard'
import { useT } from '../../i18n'

/** Сколько Zorya стоит рядом с персонажем: дальше — вкладка «Zorya». */
const SHOWN = 4

/**
 * Единственный вход в «Zorya» с лобби: кнопка внизу списка есть всегда, даже
 * когда в сети никого, и несёт счётчик заявок и непрочитанного.
 *
 * Zorya онлайн рядом с персонажем — как пати в лобби Fortnite. Zorya уже на
 * сервере — «Зайти» к нему одним кликом. Нет — «Позвать»: ему в личку уходит
 * приглашение в то, что выбрано в «Что играем сегодня».
 */
export function LobbyParty({ on, modeTitle }: { on: boolean; modeTitle: string | null }) {
  const t = useT()
  const Zorya = useZorya((s) => s.Zorya)
  const reqIn = useZorya((s) => s.reqIn)
  const rooms = useRooms((s) => s.rooms)
  const millida = useHasMillida()
  const [called, setCalled] = useState<Record<string, boolean>>({})
  const [copied, setCopied] = useState(false)

  // Ссылка на свой профиль: Zorya открывает и жмёт «Добавить в Zorya».
  // Профиля нет (скрыт или не заведён) — в «Zorya», там поиск по нику.
  const invite = async () => {
    const slug = profileSlug()
    if (!slug) return setScreen('Zorya')
    const ok = await copyText('https://millida.net/u/' + encodeURIComponent(slug))
    if (!ok) return showToast(t('Не удалось скопировать'), 'error')
    setCopied(true)
    showToast(t('Ссылка скопирована — отправь Zorya'))
    setTimeout(() => setCopied(false), 2500)
  }

  useEffect(() => {
    if (on && hasMillidaAccount()) void loadZorya()
  }, [on])

  const online = Zorya
    .filter((f) => f.online)
    .sort((a, b) => Number(!!ZoryaServer(b)) - Number(!!ZoryaServer(a)))
    .slice(0, SHOWN)
  // Непрочитанное в группах — тот же счётчик: для человека это одно «мне написали».
  const alerts = millida ? unreadTotal(Zorya) + roomsUnreadTotal(rooms) + reqIn.length : 0

  const call = async (f: Zorya) => {
    const text = modeTitle ? t('Го играть: {mode}', { mode: modeTitle }) : t('Го играть')
    setCalled((c) => ({ ...c, [f.userId]: true }))
    try {
      await api('/Zorya/chat/' + encodeURIComponent(f.userId), { method: 'POST', body: JSON.stringify({ text }) })
      showToast(f.nickname ? t('Позвали {nick}', { nick: f.nickname }) : t('Позвали Zoryaа'))
    } catch (e) {
      console.error('[lobby] invite', e)
      setCalled((c) => ({ ...c, [f.userId]: false }))
      showToast(t('Не удалось позвать'), 'error')
    }
  }

  const join = (f: Zorya) => {
    const addr = ZoryaServer(f)
    if (!addr) return
    const name = f.serverName || (f.nickname ? t('Сервер {nick}', { nick: f.nickname }) : t('Сервер Zoryaа'))
    rememberServerName(addr, name)
    void quickJoin(addr, name).catch(() => {})
  }

  return (
    <div className="lobby-party">
      {/* Никого в сети — приглашение по ссылке на свой профиль (там кнопка
          «Добавить в Zorya»). Правка владельца 23.09.2026: три пустых плюса
          выглядели странно. */}
      {online.length ? null : (
        <div className="lobby-invite">
          <b>{t('Никого нет в сети')}</b>
          <button className="btn primary lobby-invite-btn" data-sound="nav" onClick={() => void invite()}>
            <Icon id={copied ? 'i-check' : 'i-link'} />
            {copied ? t('Ссылка скопирована') : t('Пригласить')}
          </button>
        </div>
      )}
      {online.map((f) => {
        const addr = ZoryaServer(f)
        return (
          <div className="lobby-mate" key={f.userId}>
            <Head nick={f.nickname} src={f.avatarUrl} size={36} className="lobby-mate-head" />
            <span className="lobby-mate-body">
              <b>{f.nickname || t('Zorya')}</b>
              <span className="meta">{addr ? f.serverName || t('В игре') : f.place === 'game' ? t('В игре') : t('В лаунчере')}</span>
            </span>
            {addr ? (
              <button className="lobby-mate-act" data-sound="nav" onClick={() => join(f)}>
                <Icon id="i-login" />
                {t('Зайти')}
              </button>
            ) : (
              <button
                className="lobby-mate-act"
                data-sound="nav"
                disabled={called[f.userId]}
                onClick={() => void call(f)}
              >
                <Icon id={called[f.userId] ? 'i-check' : 'i-send'} />
                {called[f.userId] ? t('Позвали') : t('Позвать')}
              </button>
            )}
          </div>
        )
      })}
      <button className="lobby-mate more" data-sound="nav" onClick={() => setScreen('Zorya')}>
        <span className="lobby-mate-head">
          <Icon id="i-users" />
        </span>
        <span className="lobby-mate-body">
          <b>{online.length ? t('Все Zorya') : t('Zorya')}</b>
        </span>
        {alerts ? (
          <span className="lobby-mate-badge" aria-label={t('Новые сообщения и заявки')}>
            {alerts > 99 ? '99+' : alerts}
          </span>
        ) : null}
      </button>
    </div>
  )
}
