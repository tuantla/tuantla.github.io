import { Converter } from '../components/Converter'
import { fromMorse, toMorse } from '../lib/morse'

export function Morse() {
  return (
    <Converter
      title="Morse"
      placeholder='Text, or Morse using "." and "_" (letters separated by a space, words by "/")'
      encode={toMorse}
      decode={fromMorse}
    />
  )
}
