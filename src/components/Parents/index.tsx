import { evento } from '../../invitacion'
import './parents.css'

export default function Parents() {
  const names = evento.familia?.trim()
  const parents = names?.split(/\s+y\s+/)

  return (
    <section className="section parents">
      <div className="section__container">
        <h2 className="invitation-title">Con la bendición de mis padres</h2>
        {names ? (
          <p className="parents__names">
            {parents?.length === 2 ? (
              <>{parents[0]} <span>y</span> {parents[1]}</>
            ) : names}
          </p>
        ) : (
          <p className="parents__message">
            Gracias por acompañarme mientras crezco y por celebrar conmigo cada nuevo comienzo.
          </p>
        )}
      </div>
    </section>
  )
}
