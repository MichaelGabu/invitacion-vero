import InvitationCard from '../InvitationCard'
import './footer.css'

export default function Footer() {
  return (
    <footer className="section section--light-card footer">
      <InvitationCard title="Lluvia de sobres">
        <p className="footer__message">
          “Las mejores cosas de la vida merecen ser compartidas.{' '}
          <span>Gracias por celebrar conmigo”.</span>
        </p>
      </InvitationCard>
    </footer>
  )
}
