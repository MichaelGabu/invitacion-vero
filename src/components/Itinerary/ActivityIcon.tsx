import type { ReactNode } from 'react'

const drawings: Record<string, ReactNode> = {
  bienvenida: (
    <>
      <path d="M5 37h38M9 34h30M12 34V19a12 12 0 0 1 24 0v15M16 34V19a8 8 0 0 1 16 0v15M16 20h16M24 11v23M18 14l6 6 6-6" />
      <path d="M12 32Q5 29 6 22q5 1 6 10Zm24 0q7-3 6-10-5 1-6 10ZM20 26h1m6 0h1" />
    </>
  ),
  presentación: (
    <>
      <path d="M5 19q10 7 19-11 9 18 19 11l-4 14Q24 29 9 33Zm3 5q9 5 16-10 7 15 16 10M10 36q14-4 28 0" />
      <path d="m24 20 3 5-3 4-3-4Zm-11 8 2 1 1-2m19 1-2 1-1-2" />
      <circle cx="24" cy="5" r="2" />
      <circle cx="4" cy="17" r="1.6" />
      <circle cx="44" cy="17" r="1.6" />
    </>
  ),
  cena: (
    <>
      <circle cx="24" cy="22" r="15" />
      <circle cx="24" cy="22" r="11.5" />
      <path d="M2 9v7a2.5 2.5 0 0 0 5 0V9m-2.5 0v27m40 0V8q-5 6-4 15h4M15 25l16-9q1 11-4 15Zm0 0q9 0 16-9" />
    </>
  ),
  baile: (
    <>
      <path d="M23 1v6M3 28v6m-3-3h6" />
      <g transform="rotate(-22 23 22)" strokeWidth="1.1">
        <circle cx="23" cy="22" r="15" />
        <ellipse cx="23" cy="22" rx="7" ry="15" />
        <ellipse cx="23" cy="22" rx="12" ry="15" />
        <path d="M23 7v30M8 22h30M9 16q14 3 28 0M9 28q14-3 28 0M13 11q10 3 20 0M13 33q10-3 20 0" />
      </g>
    </>
  ),
  despedida: (
    <>
      <path d="M24 23C19 19 9 13 12 7c2-5 9-5 12 0 3-5 10-5 12 0 3 6-7 12-12 16Z" />
      <path d="M13 37q0-4-6-10L4 14q4-1 6 8l7 6-6-6q1-3 5 0l5 5q2 2 1 10Zm22 0q0-4 6-10l3-13q-4-1-6 8l-7 6 6-6q-1-3-5 0l-5 5q-2 2-1 10ZM13 33h9m4 0h9" />
    </>
  ),
}

export default function ActivityIcon({ title }: { title: string }) {
  const drawing = drawings[title.trim().toLowerCase()]
  return (
    <svg viewBox="0 0 48 40" aria-hidden="true" fill="none" stroke="currentColor"
      strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
      {drawing ?? <path d="M24 4Q26 20 42 22 26 24 24 38 22 24 6 22 22 20 24 4Z" />}
      <path fill="#bf8c44" stroke="none" d="M40 1q.5 5 5 5-4.5.5-5 5-.5-4.5-5-5 4.5 0 5-5ZM7 5q0 3 3 3-3 0-3 3 0-3-3-3 3 0 3-3Z" />
    </svg>
  )
}
