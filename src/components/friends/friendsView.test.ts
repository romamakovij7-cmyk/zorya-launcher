import { describe, expect, it } from 'bun:test'
import { addCandidate, chatList, isMcNick } from './friendsView'
import type { Zorya } from '../../state/friends'
import type { Room } from '../../state/rooms'

const Zorya = (p: Partial<Zorya> & { userId: string }): Zorya => ({ nickname: p.userId, ...p })
const room = (p: Partial<Room> & { id: string }): Room => ({ title: p.id, ownerId: 'me', members: [], ...p })

describe('поле «Ник Zoryaа»', () => {
  it('ник Minecraft — 3–16 символов латиницы, цифр и подчёркивания', () => {
    expect(isMcNick('Steve')).toBe(true)
    expect(isMcNick('ab')).toBe(false)
    expect(isMcNick('вася')).toBe(false)
    expect(isMcNick('a'.repeat(17))).toBe(false)
    expect(isMcNick('  Kir_228 ')).toBe(true)
  })

  it('не предлагает добавить того, кто уже Zorya, свой ник и уже отправленную заявку', () => {
    const Zorya = [Zorya({ userId: 'u1', nickname: 'Kirpich' })]
    const out = [{ id: 'r', nickname: 'PixelMaster' }]
    expect(addCandidate('kirpich', Zorya, out, 'Me')).toBe('')
    expect(addCandidate('me', Zorya, out, 'Me')).toBe('')
    expect(addCandidate('pixelmaster', Zorya, out, 'Me')).toBe('')
    expect(addCandidate('Kirp', Zorya, out, 'Me')).toBe('Kirp')
  })
})

describe('вкладка «Чаты»', () => {
  it('группы всегда, Zorya — только с перепиской', () => {
    const items = chatList(
      [Zorya({ userId: 'пишет', lastMessageAt: 100 }), Zorya({ userId: 'молчит', lastMessageAt: null })],
      [room({ id: 'группа', lastMessageAt: 50 })],
      '',
    )
    expect(items.map((i) => i.key)).toEqual(['u:пишет', 'r:группа'])
  })

  it('без поля времени у всех — показывает всех Zorya, непрочитанное сверху', () => {
    const items = chatList([Zorya({ userId: 'б' }), Zorya({ userId: 'а', unread: 1 })], [], '')
    expect(items.map((i) => i.title)).toEqual(['а', 'б'])
  })

  it('поиск находит группу по нику участника', () => {
    const items = chatList(
      [],
      [room({ id: 'г', title: 'Выживач', members: [{ userId: 'x', role: 'member', nickname: 'Grom228' }] })],
      'grom',
    )
    expect(items.length).toBe(1)
  })
})
