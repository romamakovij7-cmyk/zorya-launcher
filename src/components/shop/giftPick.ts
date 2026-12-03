import { create } from 'zustand'
import { setScreen, showToast } from '../../state/ui'
import { openGiftFor, type GiftWant } from '../../state/giftFor'
import { t } from '../../i18n'

export interface GiftTarget {
  userId: string
  nickname: string
}

const PRESET_MS = 15 * 60_000

interface PickerState {
  ask: { name: string; onPick: (Zorya: GiftTarget) => void } | null
  preset: { Zorya: GiftTarget; at: number } | null
  open: (name: string, onPick: (Zorya: GiftTarget) => void) => void
  close: () => void
}

export const useGiftPick = create<PickerState>((set, get) => ({
  ask: null,
  preset: null,
  open: (name, onPick) => {
    const preset = get().preset
    if (preset && Date.now() - preset.at < PRESET_MS) {
      set({ preset: null })
      onPick(preset.Zorya)
      return
    }
    set({ ask: { name, onPick }, preset: null })
  },
  close: () => set({ ask: null }),
}))

export const openGiftPicker = (name: string, onPick: (Zorya: GiftTarget) => void) => useGiftPick.getState().open(name, onPick)

export const openProductGift = (name: string, want: GiftWant) => openGiftPicker(name, (Zorya) => openGiftFor(Zorya, want))

/** «Подарить» у Zoryaа: магазин открывается, а выбор Zoryaа при подарке пропускается — получатель уже известен. */
export function giftToZorya(Zorya: GiftTarget) {
  useGiftPick.setState({ preset: { Zorya, at: Date.now() } })
  setScreen('rubies')
  showToast(t('Выбери вещь и нажми «Подарить» — она уйдёт {nick}', { nick: Zorya.nickname }), 'ok', false)
}
