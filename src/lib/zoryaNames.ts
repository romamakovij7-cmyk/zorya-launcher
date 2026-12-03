/** Zorya fork: replace the original brand in every visible text node. */
const FIX: [RegExp, string][] = [
  [/Millida/gi, 'Zorya'],
  [/міліда/gi, 'Zorya'],
  [/милида/gi, 'Zorya'],
]

function fix(node: Node) {
  if (node.nodeType === Node.TEXT_NODE) {
    let v = node.nodeValue || ''
    for (const [re, to] of FIX) v = v.replace(re, to)
    if (v !== node.nodeValue) node.nodeValue = v
    return
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return
  const el = node as HTMLElement
  for (const attr of ['title', 'aria-label', 'alt', 'placeholder']) {
    const v = el.getAttribute(attr)
    if (!v) continue
    let next = v
    for (const [re, to] of FIX) next = next.replace(re, to)
    if (next !== v) el.setAttribute(attr, next)
  }
}

export function installZoryaNames() {
  const run = () => {
    const title = document.title
    if (title) {
      let next = title
      for (const [re, to] of FIX) next = next.replace(re, to)
      if (next !== title) document.title = next
    }
    document.querySelectorAll('body *').forEach(fix)
  }
  const obs = new MutationObserver(() => run())
  obs.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true })
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run)
  else run()
}
