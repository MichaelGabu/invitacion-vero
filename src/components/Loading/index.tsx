import { evento } from '../../invitacion'
import './loading.css'

export default function Loading() {
  return (
    <main className="loading">
      <div className="loading__content">
        <div className="loading__letter" aria-hidden="true">
          <svg viewBox="0 0 260 140" fill="currentColor">
            <path d="M35 44Q36 57 46 58Q36 59 35 72Q34 59 24 58Q34 57 35 44ZM214 74Q215 93 228 94Q215 95 214 114Q213 95 200 94Q213 93 214 74Z" />
            <path d="M54 19Q55 27 61 28Q55 29 54 37Q53 29 47 28Q53 27 54 19ZM229 45Q230 53 236 54Q230 55 229 63Q228 55 222 54Q228 53 229 45Z" />
            <circle cx="48" cy="87" r="2" />
            <circle cx="15" cy="80" r="1.5" />
            <circle cx="210" cy="32" r="2" />
            <circle cx="244" cy="81" r="1.5" />
          </svg>
        </div>
        <h1>{evento.nombre}</h1>
        <p role="status">Preparando tu invitación</p>
        <div className="loading__glimmer" aria-hidden="true" />
      </div>
    </main>
  )
}
