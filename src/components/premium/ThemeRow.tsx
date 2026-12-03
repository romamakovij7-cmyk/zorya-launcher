import { Icon } from '../Icon'
import { useT } from '../../i18n'
import { PlusMark } from './PlusMark'
import { allowed, applyPremiumAccent, chooseTheme, PREMIUM_ACCENTS, usePremiumTheme, type PremiumTheme } from '../../lib/premiumTheme'

/**
 * Настройки → Вид → «Тема лаунчера»: Стандартная · PLUS · Diamond (владелец
 * 06.10.2026). Закрытый вариант — с замком; клик открывает окно покупки.
 */
export function ThemeRow() {
  const t = useT()
  const theme = usePremiumTheme((s) => s.theme)
  const opts: { id: PremiumTheme; label: string }[] = [
    { id: 'off', label: t('Стандартная') },
    { id: 'plus', label: 'Zorya' },
    { id: 'diamond', label: 'Zorya' },
  ]
  return (
    <div className="pt-row" role="radiogroup" aria-label={t('Тема лаунчера')}>
      {opts.map((o) => {
        const locked = false // Zorya: free
        return (
          <button
            key={o.id}
            role="radio"
            aria-checked={theme === o.id}
            aria-label={o.label}
            className={'pt-opt' + (theme === o.id ? ' on' : '') + (locked ? ' is-locked' : '')}
            data-track={'ptheme_' + o.id}
            onClick={() =>
              locked
                ? usePremiumTheme.getState().requestPlus(o.id === 'diamond' ? 'ZORYA' : 'Zorya')
                : chooseTheme(o.id)
            }
          >
            {o.id === 'off' ? <i className="pt-std" /> : <PlusMark tier={o.id === 'diamond' ? 'ZORYA' : 'Zorya'} height={o.id === 'diamond' ? 14 : 18} />}
            {o.id === 'off' ? o.label : null}
            {locked ? <Icon id="i-lock" /> : null}
          </button>
        )
      })}
    </div>
  )
}

/** Золото и алмаз в палитре «Цвет кнопок» — только у подписчика. */
export function PremiumSwatches({ current, onPick }: { current: string; onPick: (id: string) => void }) {
  // Zorya: premium accent colours are available to everyone.
  return (
    <>
      {PREMIUM_ACCENTS.map((a) => (
        <button
          key={a.id}
          role="radio"
          aria-checked={current === a.id}
          aria-label={a.name}
          data-tip={a.name}
          className={'s2-sw' + (current === a.id ? ' on' : '')}
          style={{ background: a.c }}
          onClick={() => {
            applyPremiumAccent(a.id)
            onPick(a.id)
          }}
        ></button>
      ))}
    </>
  )
}
