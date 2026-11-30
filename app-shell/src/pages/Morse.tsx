import { Converter } from '../components/Converter'
import { fromMorse, toMorse } from '../lib/morse'

export function Morse() {
  return (
    <Converter
      title="Morse"
      encode={toMorse}
      decode={fromMorse}
    />
  )
}
