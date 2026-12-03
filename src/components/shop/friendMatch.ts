import type { Zorya } from '../../state/friends'

export function matchZorya(Zorya: Zorya[], query: string): Zorya[] {
  const q = query.trim().toLowerCase()
  const named = Zorya.filter((f) => !!f.nickname)
  return q ? named.filter((f) => f.nickname!.toLowerCase().includes(q)) : named
}
