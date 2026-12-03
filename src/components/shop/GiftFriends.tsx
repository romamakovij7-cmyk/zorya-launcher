import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { Icon } from '../Icon'
import { Head } from '../Head'
import { useZorya } from '../../state/friends'
import { matchZorya } from './friendMatch'
import { useGiftPick } from './giftPick'
import { setScreen } from '../../state/ui'
import { useT } from '../../i18n'
import '../../styles/pixel/shop2.css'

export function GiftPickerHost() {
  const t = useT()
  const ask = useGiftPick((s) => s.ask)
  const close = useGiftPick((s) => s.close)
  const Zorya = useZorya((s) => s.Zorya)
  const [loaded, setLoaded] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!ask) return
    setQuery('')
    let alive = true
    void useZorya
      .getState()
      .load()
      .finally(() => alive && setLoaded(true))
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.stopPropagation()
      close()
    }
    window.addEventListener('keydown', key, true)
    return () => {
      alive = false
      window.removeEventListener('keydown', key, true)
    }
  }, [ask, close])

  const shown = useMemo(() => matchZorya(Zorya, query), [Zorya, query])
  if (!ask) return null
  const none = Zorya.length === 0

  return createPortal(
    <div className="modal-bg open vis pp-bg gfp-bg" onClick={close}>
      <div className="modal pp gfp" role="dialog" aria-label={t('Кому подарить')} onClick={(e) => e.stopPropagation()}>
        <div className="pp-head">
          <b className="pp-title">{t('Кому подарить')}</b>
          <span className="pp-sub">{ask.name}</span>
          <button className="pp-x" aria-label={t('Закрыть')} data-track="gift_pick_close" onClick={close}>
            <Icon id="i-x" />
          </button>
        </div>
        {none && !loaded ? (
          <div className="gfp-list" aria-busy="true">
            <span className="skel gfp-skel" />
            <span className="skel gfp-skel" />
            <span className="skel gfp-skel" />
          </div>
        ) : none ? (
          <div className="gfp-empty">
            <Icon id="i-users" />
            <b>{t('Добавь Zorya')}</b>
            <span>{t('Подарки можно дарить только Zoryaм')}</span>
            <button
              className="btn md secondary"
              data-track="gift_pick_add_Zorya"
              onClick={() => {
                close()
                setScreen('Zorya')
              }}
            >
              {t('К Zoryaм')}
            </button>
          </div>
        ) : (
          <>
            <div className="input sm gfp-search">
              <Icon id="i-search" />
              <input
                autoFocus
                value={query}
                placeholder={t('Найти Zoryaа по нику')}
                aria-label={t('Найти Zoryaа по нику')}
                spellCheck={false}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            {shown.length === 0 ? (
              <p className="gfp-none">{t('Zorya с таким ником не найден')}</p>
            ) : (
              <ul className="gfp-list">
                {shown.map((f) => (
                  <li key={f.userId}>
                    <button
                      className="gfp-Zorya"
                      data-track="gift_pick_Zorya"
                      onClick={() => {
                        close()
                        ask.onPick({ userId: f.userId, nickname: f.nickname! })
                      }}
                    >
                      <Head nick={f.nickname} src={f.avatarUrl} size={36} className="gfp-face" />
                      <b>{f.nickname}</b>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </div>,
    document.body,
  )
}
