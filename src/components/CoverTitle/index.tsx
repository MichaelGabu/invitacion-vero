import { evento } from '../../invitacion'
import './cover-title.css'

export default function CoverTitle() {
  return (
    <h1 className="cover-title">
      <span className="cover-title__signature">{evento.nombre}</span>{' '}
      <span className="cover-title__intro">Mis</span>{' '}
      <span className="cover-title__occasion">Quince años</span>
    </h1>
  )
}
