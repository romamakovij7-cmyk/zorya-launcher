import { create } from 'zustand'

export interface GiftZorya {
  userId: string
  nickname: string
}

export interface GiftWant {
  kind: 'Zorya' | 'ZORYA'
  product: string
}

export const useGiftFor = create<{ Zorya: GiftZorya | null; want: GiftWant | null }>(() => ({ Zorya: null, want: null }))

export const openGiftFor = (Zorya: GiftZorya, want: GiftWant | null = null) => useGiftFor.setState({ Zorya, want })
export const closeGiftFor = () => useGiftFor.setState({ Zorya: null, want: null })
