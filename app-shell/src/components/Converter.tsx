import { useState } from 'react'

const BTN =
  'min-h-11 px-4 text-sm font-semibold rounded bg-blue-500 text-white hover:bg-blue-600 active:bg-blue-700 transition-colors'
const LABEL = 'text-[11px] font-semibold text-gray-500 uppercase tracking-wide'
// 16px font avoids iOS Safari zooming in when a textarea is focused
const AREA = 'w-full font-mono text-base p-3 border border-gray-300 rounded outline-none focus:border-blue-400'

interface Props {
  title: string
  inputLabel?: string
  placeholder?: string
  encode: (input: string) => string
  decode: (input: string) => string
}

/** Full width, responsive encode/decode form shared by the converter apps */
export function Converter({ title, inputLabel = 'Input', placeholder, encode, decode }: Props) {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')

  const run = (fn: (s: string) => string) => {
    try {
      setOutput(fn(input))
    } catch {
      setOutput(`Invalid ${title} input`)
    }
  }

  return (
    <div className="flex flex-col gap-3 w-full p-3 sm:p-4 pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))]">
      <h1 className="text-sm font-semibold text-gray-700">{title}</h1>
      <label className={LABEL} htmlFor="conv-input">{inputLabel}</label>
      <textarea
        id="conv-input"
        className={AREA}
        rows={6}
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder={placeholder}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
      />
      <div className="grid grid-cols-2 sm:flex gap-2">
        <button className={BTN} onClick={() => run(encode)}>Encode</button>
        <button className={BTN} onClick={() => run(decode)}>Decode</button>
      </div>
      <label className={LABEL} htmlFor="conv-output">Output</label>
      <textarea id="conv-output" className={`${AREA} bg-gray-50`} rows={6} value={output} readOnly />
    </div>
  )
}
