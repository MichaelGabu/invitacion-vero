import { evento } from '../../invitacion'
import InvitationCard from '../InvitationCard'
import './dresscode.css'

export default function DressCode() {
  const { vestuario, ellas, ellos, coloresReservados } = evento
  const general = vestuario || 'Por confirmar'

  return (
    <section className="section section--tall-card dresscode">
      <InvitationCard title="Código de vestuario">
        {vestuario && ellas && ellos && <p className="dresscode__style">{vestuario}</p>}

        <dl className="dresscode__outfits">
          <div>
            <dt>Vestido</dt>
            <dd>{ellas || general}</dd>
          </div>
          <div>
            <dt>Traje</dt>
            <dd>{ellos || general}</dd>
          </div>
        </dl>

        {coloresReservados.length > 0 && (
          <div className="dresscode__palette">
            <h3>Colores reservados para Vero</h3>
            <ul>
              {coloresReservados.map(({ nombre, color }) => (
                <li key={nombre}>
                  <span aria-hidden="true" style={{ backgroundColor: color }} />
                  {nombre}
                </li>
              ))}
            </ul>
          </div>
        )}
      </InvitationCard>
    </section>
  )
}
