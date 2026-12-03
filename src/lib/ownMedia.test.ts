import { expect, test } from 'bun:test'
import { isOwnMediaUrl } from './ownMedia'

test('вложения чата грузятся только из своего хранилища', () => {
  expect(isOwnMediaUrl('https://millida.net/chat/a.png')).toBe(true)
  expect(isOwnMediaUrl('https://CDN.millida.net/chat/a.png')).toBe(true)
  expect(isOwnMediaUrl('blob:tauri://localhost/123')).toBe(true)
  expect(isOwnMediaUrl('http://millida.net/a.png')).toBe(false)
  expect(isOwnMediaUrl('https://millida.net.evil.io/a.png')).toBe(false)
  expect(isOwnMediaUrl('https://evil.io/track.png')).toBe(false)
  expect(isOwnMediaUrl('')).toBe(false)
})
