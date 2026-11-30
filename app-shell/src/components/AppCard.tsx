import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'

const CARD =
  'flex flex-col items-center gap-2 p-4 bg-white border border-gray-300 rounded hover:border-blue-400 transition-colors'

interface Props {
  title: string
  icon: ReactNode
  /** in-app route (react-router) */
  to?: string
  /** link to another app (full page navigation) */
  href?: string
}

export function AppCard({ title, icon, to, href }: Props) {
  const content = (
    <>
      <span className="w-12 h-12 text-blue-500 flex items-center justify-center">{icon}</span>
      <span className="text-sm font-semibold text-gray-900">{title}</span>
    </>
  )
  if (to) {
    return (
      <NavLink to={to} className={CARD}>
        {content}
      </NavLink>
    )
  }
  return (
    <a href={href} className={CARD}>
      {content}
    </a>
  )
}

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  )
}

/** Lock with a code mark: encode / decode */
export const Base64Icon = () => (
  <Svg>
    <rect x="4" y="10" width="16" height="11" rx="2" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    <path d="M10 15l-1.5 1.5L10 18M14 15l1.5 1.5L14 18" />
  </Svg>
)

/** Curly braces: JSON */
export const JsonIcon = () => (
  <Svg>
    <path d="M9 4C6.5 4 7 7 7 8.5S6.5 11 4 12c2.5 1 3 1.5 3 3.5S6.5 20 9 20" />
    <path d="M15 4c2.5 0 2 3 2 4.5S17.5 11 20 12c-2.5 1-3 1.5-3 3.5S17.5 20 15 20" />
  </Svg>
)

/** Calendar with a moon */
export const CalendarIcon = () => (
  <Svg>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M8 3v4M16 3v4M3 10h18" />
    <path d="M14.5 13.2a3 3 0 1 0 1.8 4.6 3.6 3.6 0 0 1-1.8-4.6z" />
  </Svg>
)

/** Dots and dashes: Morse code */
export const MorseIcon = () => (
  <Svg>
    <circle cx="5" cy="8" r="1.6" fill="currentColor" stroke="none" />
    <path d="M10 8h9" />
    <path d="M5 16h9" />
    <circle cx="19" cy="16" r="1.6" fill="currentColor" stroke="none" />
  </Svg>
)
