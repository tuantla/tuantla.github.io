// International Morse code, written with "#" (dot) and "*" (dash).
// Letters are separated by a space, words by " / ".
// The table below uses "." and "_" internally; they are swapped to "#" and "*" at the edges.
const TABLE: Record<string, string> = {
  A: '._', B: '_...', C: '_._.', D: '_..', E: '.', F: '.._.', G: '__.', H: '....', I: '..', J: '.___',
  K: '_._', L: '._..', M: '__', N: '_.', O: '___', P: '.__.', Q: '__._', R: '._.', S: '...', T: '_',
  U: '.._', V: '..._', W: '.__', X: '_.._', Y: '_.__', Z: '__..',
  '0': '_____', '1': '.____', '2': '..___', '3': '...__', '4': '...._',
  '5': '.....', '6': '_....', '7': '__...', '8': '___..', '9': '____.',
  '.': '._._._', ',': '__..__', '?': '..__..', "'": '.____.', '!': '_._.__', '/': '_.._.',
  '(': '_.__.', ')': '_.__._', '&': '._...', ':': '___...', ';': '_._._.', '=': '_..._',
  '+': '._._.', '-': '_...._', '"': '._.._.', '@': '.__._.',
}

const REVERSE: Record<string, string> = Object.fromEntries(Object.entries(TABLE).map(([c, m]) => [m, c]))

/** Remove accents (Vietnamese included) so "Việt Nam" -> "VIET NAM" */
function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toUpperCase()
}

const toSymbols = (m: string) => m.replace(/\./g, '#').replace(/_/g, '*')
const fromSymbols = (m: string) => m.replace(/#/g, '.').replace(/\*/g, '_')

/** Characters without a Morse code are skipped */
export function toMorse(text: string): string {
  const morse = normalize(text)
    .split(/\s+/)
    .map(word =>
      [...word]
        .map(ch => TABLE[ch])
        .filter(Boolean)
        .join(' '),
    )
    .filter(Boolean)
    .join(' / ')
  return toSymbols(morse)
}

/** Accepts "#" (dot) / "*" (dash), letters separated by spaces, words by "/" */
export function fromMorse(morse: string): string {
  return fromSymbols(morse.trim())
    .split(/\s*\/\s*|\s{3,}/)
    .map(word =>
      word
        .split(/\s+/)
        .filter(Boolean)
        .map(code => REVERSE[code] ?? '?')
        .join(''),
    )
    .join(' ')
}
