import { Converter } from '../components/Converter'

function encode(text: string): string {
  const bytes = new TextEncoder().encode(text)
  let bin = ''
  bytes.forEach(b => (bin += String.fromCharCode(b)))
  return btoa(bin)
}

function decode(b64: string): string {
  const bin = atob(b64.replace(/\s+/g, ''))
  return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)))
}

export function Base64() {
  return <Converter title="Base64" placeholder="Text or Base64..." encode={encode} decode={decode} />
}
