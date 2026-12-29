import { useEffect, useState } from 'react'
import InvitationCard from '../InvitationCard'
import './timer.css'

const units = [
  ['days', 'Días'],
  ['hours', 'Horas'],
  ['minutes', 'Minutos'],
  ['seconds', 'Segundos'],
] as const

function countDown(date: string) {
  const distance = Math.max(0, Date.parse(date) - Date.now())
  return {
    days: Math.floor(distance / 86400000),
    hours: Math.floor(distance / 3600000) % 24,
    minutes: Math.floor(distance / 60000) % 60,
    seconds: Math.floor(distance / 1000) % 60,
  }
}

export default function Timer({ date }: { date: string }) {
  const [timeLeft, setTimeLeft] = useState(() => countDown(date))

  useEffect(() => {
    if (!date) return
    const interval = setInterval(() => setTimeLeft(countDown(date)), 1000)
    return () => clearInterval(interval)
  }, [date])

  return (
    <section className="section section--tall-card timer">
      <InvitationCard title="Cuenta regresiva">
        {!date && <p>La cuenta comenzará al confirmar la fecha.</p>}
        <div className="timer__countdown" role="timer">
          {units.map(([unit, label]) => (
            <div className="timer__unit" key={unit}>
              <strong>{date ? String(timeLeft[unit]).padStart(2, '0') : '–'}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </InvitationCard>
    </section>
  )
}
