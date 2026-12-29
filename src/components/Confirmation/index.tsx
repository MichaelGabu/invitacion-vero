import { useState } from 'react'
import type { FormEvent } from 'react'
import { evento } from '../../invitacion'
import type { Guest } from '../../invitacion'
import InvitationCard from '../InvitationCard'
import './confirmation.css'

export default function Confirmation({ guest }: {guest: Guest | null}) {
  const maxCupos = guest?.asientos ?? 1
  const [nombre, setNombre] = useState(guest?.nombre || '')
  const [asiste, setAsiste] = useState(true)
  const [cupos, setCupos] = useState(String(maxCupos))
  const telefono = String(evento.whatsapp || '').replace(/\D/g,'')

  function ajustarCupos(cambio: number) {
    const nuevo = Math.trunc(Number(cupos)) + cambio
    setCupos(String(Math.max(1, Math.min(maxCupos, nuevo))))
  }

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const campo = e.currentTarget.elements.namedItem('nombre') as HTMLInputElement
    if (!nombre.trim()) { campo.setCustomValidity('Escribe tu nombre.'); campo.reportValidity(); return }
    const cantidad = maxCupos > 1 ? ' para ' + cupos + (cupos === '1' ? ' persona' : ' personas') : ''
    const respuesta = asiste ? 'Confirmo mi asistencia' + cantidad + '.' : 'Esta vez no podré asistir.'
    const texto = '¡Hola! Soy ' + nombre.trim() + '. ' + respuesta + ' Muchas gracias por la invitación a celebrar los quince años de Vero.'
    window.open('https://wa.me/' + telefono + '?text=' + encodeURIComponent(texto), '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="section section--tall-card confirmation">
      <InvitationCard title="Confirma tu asistencia">
        {evento.fechaLimite && (
          <p className="confirmation__deadline">
            Por favor, responde antes del <strong>{evento.fechaLimite}.</strong>
          </p>
        )}
        <form className="confirmation__form" onSubmit={enviar}>
          <label className="confirmation__field">
            Tu nombre
            <input
              name="nombre" required maxLength={100} autoComplete="name" value={nombre}
              onChange={e => { e.target.setCustomValidity(''); setNombre(e.target.value) }}
            />
          </label>

          <fieldset>
            <legend>¿Podrás acompañarnos?</legend>
            <div className="confirmation__choices">
              <label>
                <input type="radio" name="asiste" checked={asiste} onChange={() => setAsiste(true)} />
                Sí, asistiré
              </label>
              <label>
                <input type="radio" name="asiste" checked={!asiste} onChange={() => setAsiste(false)} />
                No podré asistir
              </label>
            </div>
          </fieldset>

          {asiste && maxCupos > 1 && (
            <div className="confirmation__field">
              <div className="confirmation__capacity">
                <label htmlFor="cupos">Personas que asistirán</label>
                <span id="limite-cupos">Máximo {maxCupos}</span>
              </div>
              <div className="confirmation__counter">
                <button type="button" aria-label="Quitar una persona" disabled={Number(cupos) <= 1}
                  onClick={() => ajustarCupos(-1)}>−</button>
                <input
                  id="cupos" type="number" inputMode="numeric" required min="1" max={maxCupos}
                  aria-describedby="limite-cupos" value={cupos} onChange={e => setCupos(e.target.value)}
                />
                <button type="button" aria-label="Agregar una persona" disabled={Number(cupos) >= maxCupos}
                  onClick={() => ajustarCupos(1)}>+</button>
              </div>
            </div>
          )}

          <button type="submit" className="confirmation__submit">Responder por WhatsApp</button>
          <small>
            {telefono ? 'Envía el mensaje para entregar tu respuesta.' : 'Selecciona el chat de quien te invitó y envía tu respuesta.'}
          </small>
        </form>
      </InvitationCard>
    </section>
  )
}
