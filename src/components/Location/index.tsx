import { evento } from '../../invitacion'
import Icon from '../Icons'
import InvitationCard from '../InvitationCard'
import jardinDeLaTorre from '../../assets/images/jardin-de-la-torre.webp'
import './location.css'

export default function Location() {
  const { lugar, direccion, mapa } = evento
  const destino = [lugar, direccion].filter(Boolean).join(', ')
  const url = /^https?:\/\//i.test(mapa)
    ? mapa
    : direccion && 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(destino)

  return (
    <section className="section section--light-card location">
      <InvitationCard
        title="La celebración"
        illustration={
          <img
            className="location__garden" src={jardinDeLaTorre} width="1199" height="675"
            alt="Ilustración del jardín de la torre entre glicinas y faroles" loading="lazy"
          />
        }
      >
        <h3 className="location__venue">{lugar || 'Lugar por confirmar'}</h3>
        {direccion && <p className="location__address">{direccion}</p>}
        {url && (
          <a className="button location__map" href={url} target="_blank" rel="noopener noreferrer">
            <Icon name="map-pin" size={20} />
            Ver ubicación
          </a>
        )}
      </InvitationCard>
    </section>
  )
}
