import { useEffect, useRef, useState } from 'react'
import { evento } from '../../invitacion'
import portada from '../../assets/images/portada.webp'
import videoPortada from '../../assets/video/portada.mp4'
import './envelope.css'

interface EnvelopeProps {
  guestName: string
  guestSeats?: number
  open: boolean
  onOpen: () => void
}

export default function Envelope({ guestName, guestSeats, open, onOpen }: EnvelopeProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const [estado, setEstado] = useState<'listo' | 'saliendo' | 'reproduciendo' | 'error'>('listo')
  const [videoVisible, setVideoVisible] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    const overlay = overlayRef.current
    if (estado !== 'saliendo' || !video || !overlay) return
    let activo = true
    const salida = overlay.getAnimations().map(animacion => animacion.finished)
    void Promise.allSettled(salida).then(() => {
      if (!activo || video.error) return
      setEstado('reproduciendo')
      void video.play().then(() => setVideoVisible(true)).catch(() => setEstado('error'))
    })
    return () => { activo = false }
  }, [estado])

  function reproducir() {
    if (estado === 'error') {
      onOpen()
      return
    }
    const video = videoRef.current
    if (!video || estado !== 'listo') return
    // Autoriza el audio con el toque en iOS y mantiene el video detenido durante la salida.
    void video.play().catch(() => { /* La reproducción definitiva gestiona los errores. */ })
    video.pause()
    setEstado('saliendo')
  }

  return (
    <main className={open ? 'envelope envelope--open' : 'envelope'} inert={open} aria-hidden={open}>
      <img className="envelope__still" src={portada} alt="" />
      <video className={videoVisible ? 'envelope__video envelope__video--visible' : 'envelope__video'} ref={videoRef} src={videoPortada}
        playsInline preload="metadata" aria-hidden="true"
        onEnded={onOpen} onError={() => setEstado('error')}
        onPause={() => {
          if (videoRef.current?.paused && !videoRef.current.ended) setEstado(estado => estado === 'reproduciendo' ? 'listo' : estado)
        }} />
      {estado !== 'reproduciendo' && !open && <div ref={overlayRef} inert={estado === 'saliendo'}
        className={estado === 'saliendo' ? 'envelope__overlay envelope__overlay--leaving' : 'envelope__overlay'}>
        <header className="envelope__heading">
          <p className="envelope__kicker">Mis quince años</p>
          <h1>{evento.nombre}</h1>
          {evento.fecha && <p className="envelope__date">{evento.fecha}</p>}
        </header>
        <div className="envelope__recipient">
          <p className="envelope__kicker">{guestSeats ? 'Invitación para' : 'Una carta para'}</p>
          <h2>{guestSeats ? guestName : 'Ti'}</h2>
          {!!guestSeats && <p>{guestSeats} {guestSeats === 1 ? 'lugar reservado' : 'lugares reservados'}</p>}
          {estado === 'error' && <p role="status">No se pudo reproducir el video.</p>}
          <button type="button" className="envelope__play" onClick={reproducir}>
            {estado === 'error' ? 'Abrir invitación' : 'Reproducir invitación'}
          </button>
        </div>
      </div>}
    </main>
  )
}
