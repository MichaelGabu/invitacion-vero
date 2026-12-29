import type { ReactNode } from 'react'
import './invitation-card.css'

export default function InvitationCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="section__container invitation-card">
      <h2 className="invitation-card__title">{title}</h2>
      {children}
    </div>
  )
}
