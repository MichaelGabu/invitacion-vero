import type { ReactNode } from 'react'
import './invitation-card.css'

interface InvitationCardProps {
  title: string
  illustration?: ReactNode
  children: ReactNode
}

export default function InvitationCard({ title, illustration, children }: InvitationCardProps) {
  return (
    <div className="section__container invitation-card">
      {illustration}
      <h2 className="invitation-title invitation-card__title">{title}</h2>
      {children}
    </div>
  )
}
