import { useState, useEffect, useRef, type CSSProperties } from 'react'
import Envelope from './components/Envelope'
import Head from './components/Head'
import DateSection from './components/Date'
import Prayer from './components/Prayer'
import Timer from './components/Timer'
import Location from './components/Location'
import DressCode from './components/DressCode'
import Photo from './components/Photo'
import Itinerary from './components/Itinerary'
import Parents from './components/Parents'
import Confirmation from './components/Confirmation'
import Footer from './components/Footer'
import SaveInvitation from './components/SaveInvitation'
import useHomeScreen from './components/SaveInvitation/useHomeScreen'
import Divider from './components/Divider'
import Loading from './components/Loading'
import NotFound from './components/NotFound'
import Audio from './components/Audio'
import { evento, getGuest, invitadoDeMuestra } from './invitacion'
import type { Guest } from './invitacion'
import torre from './assets/images/torre.webp'
import lago from './assets/images/faroles.webp'
import cancionDeVero from './assets/audio/kingdom-dance.mp3'
import './App.css'

const mostrarItinerario = false

// Distribución asimétrica: unas luces están cerca y otras al fondo.
const farolesCarta = [
  [2, 106, .47], [5, 20, .07], [11, 58, .22], [16, 25, .09],
  [22, 36, .14], [27, 112, .50], [33, 17, .055], [38, 55, .23],
  [44, 96, .42], [49, 24, .08], [55, 62, .26], [61, 19, .06],
  [67, 43, .17], [74, 114, .52], [82, 18, .065], [91, 67, .29],
]

function LanternField() {
  const layer = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = layer.current
    if (!element) return
    const lights = Array.from(element.querySelectorAll<HTMLElement>('.lantern-field__light'))
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    const update = () => {
      frame = 0
      if (motion.matches) {
        lights.forEach(light => {
          light.style.removeProperty('--lantern-shift')
          light.style.removeProperty('--lantern-x')
        })
        return
      }
      const top = element.getBoundingClientRect().top
      const center = window.innerHeight / 2
      // Solo leen geometría las luces; el desplazamiento no cambia el flujo.
      const shifts = lights.map((light, index) => {
        const y = top + light.offsetTop + light.offsetHeight / 2 - center
        const depth = farolesCarta[index][2]
        const limit = 45 + depth * 500
        return {
          vertical: Math.max(-limit, Math.min(limit, -y * depth)),
          lateral: Math.sin(y / 260 + index * 1.4) * depth * 18,
        }
      })
      lights.forEach((light, index) => {
        light.style.setProperty('--lantern-shift', shifts[index].vertical.toFixed(1) + 'px')
        light.style.setProperty('--lantern-x', shifts[index].lateral.toFixed(1) + 'px')
      })
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const observer = new ResizeObserver(schedule)
    observer.observe(element)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    motion.addEventListener('change', schedule)
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      motion.removeEventListener('change', schedule)
    }
  }, [])
  return <div className="lantern-field" ref={layer} aria-hidden="true">
    {farolesCarta.map(([top, width, depth], index) => <span key={index} className="lantern-field__light"
      data-plane={depth >= .36 ? 'near' : depth >= .18 ? 'mid' : 'far'}
      data-sprite={depth >= .18 ? (index % 3 === 0 ? 'a' : 'b') : (index % 2 === 0 ? 'c' : 'd')}
      style={{ '--top': top + '%', '--lantern-width': width + 'px' } as CSSProperties} />)}
  </div>
}

type Acceso = 'cargando' | 'listo' | 'invalido' | 'error'
export default function App() {
  const { installed, requestInstall } = useHomeScreen()
  const codigo = new URLSearchParams(window.location.search).get('guest')
  const [guest, setGuest] = useState<Guest | null>(() => codigo === null && !evento.soloConCodigo ? invitadoDeMuestra() : null)
  const [acceso, setAcceso] = useState<Acceso>(codigo === null ? (evento.soloConCodigo ? 'invalido' : 'listo') : 'cargando')
  const [intento, setIntento] = useState(0)
  const [abierta, setAbierta] = useState(false)
  const [sobreVisible, setSobreVisible] = useState(true)
  const audioRef = useRef<HTMLAudioElement>(null)
  const cartaRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (codigo === null) return
    const abort = new AbortController()
    getGuest(codigo, abort.signal).then(persona => {
      if (abort.signal.aborted) return
      setGuest(persona); setAcceso(persona ? 'listo' : 'invalido')
    }).catch(() => { if (!abort.signal.aborted) setAcceso('error') })
    return () => abort.abort()
  }, [codigo, intento])
  useEffect(() => {
    if (!abierta) return
    cartaRef.current?.focus({preventScroll: true})
    const timer = setTimeout(()=>setSobreVisible(false), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 900)
    return () => clearTimeout(timer)
  }, [abierta])
  if (acceso === 'cargando') return <Loading />
  if (acceso === 'invalido') return <NotFound />
  if (acceso === 'error') return <main className="estado"><h1>No pudimos cargar tu invitación</h1><button className="button" onClick={()=>{setAcceso('cargando');setIntento(i=>i+1)}}>Volver a intentar</button></main>

  const pista = Number(guest?.cancion || 1) - 1
  const cancionInvitado = evento.canciones[pista] || evento.canciones[0]
  const fecha = Number.isFinite(Date.parse(evento.fechaISO)) ? evento.fechaISO : ''
  function openInvitation() {
    setAbierta(true)
    if (audioRef.current) {
      audioRef.current.currentTime = 0
      void audioRef.current.play().catch(() => { /* El reproductor permite reintentar. */ })
    }
  }
  return <>
    <audio ref={audioRef} src={cancionInvitado || cancionDeVero} preload="none" />
    {sobreVisible && <Envelope guestName={guest?.nombre || 'Ti'} guestSeats={guest?.asientos} open={abierta} onOpen={openInvitation} />}
    {abierta && <div className="invitation invitation--open" ref={cartaRef} tabIndex={-1}>
      <Head />
      <main>
        <LanternField />
        <DateSection date={fecha} />
        <Divider />
        <Prayer prayer={evento.oracion} />
        <Audio audioRef={audioRef} title={cancionInvitado ? 'Los quince de Vero' : 'Kingdom Dance'} />
        <Photo src={evento.fotos[0] || torre} alt={evento.fotos[0] ? 'Recuerdo de Vero' : 'La torre de Rapunzel entre glicinas'} />
        <Parents />
        <Divider type="flower" />
        <Timer date={fecha} />
        <Location />
        <Divider type="flower2" />
        <DressCode />
        <Photo src={evento.fotos[1] || lago} alt={evento.fotos[1] ? 'Un recuerdo especial de Vero' : 'Una barca entre faroles dorados'} />
        {mostrarItinerario && <Itinerary />}
        <Footer />
        <Confirmation guest={guest} />
        <Divider type="flower4" />
        {!installed && <SaveInvitation requestInstall={requestInstall} />}
        <button className="regresar" onClick={()=>{
          audioRef.current?.pause(); setAbierta(false); setSobreVisible(true); window.scrollTo({top:0,behavior:'instant'})
          requestAnimationFrame(()=>document.querySelector<HTMLButtonElement>('.envelope__play')?.focus())
        }}>Volver al sobre</button>
      </main>
    </div>}
  </>
}
