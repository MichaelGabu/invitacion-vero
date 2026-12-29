import { useState, useEffect } from 'react'
import type { RefObject } from 'react'
import Button from '../Button'
import './audio.css'

const formularioCanciones = 'https://docs.google.com/forms/d/e/1FAIpQLSew3Mkw-103mIjNrp7ZB2TSu6jv18jyesNwDJLpUDKCOQWP9A/viewform'

export default function Audio({ audioRef }: {audioRef: RefObject<HTMLAudioElement | null>}) {
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)
  const [formReady, setFormReady] = useState(false)
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const sync = () => setPlaying(!audio.paused && !audio.ended)
    sync()
    for (const event of ['play','pause','ended','error']) audio.addEventListener(event, sync)
    return () => { for (const event of ['play','pause','ended','error']) audio.removeEventListener(event, sync) }
  }, [audioRef])
  function toggle() {
    const audio = audioRef.current
    if (!audio) return
    setError(false)
    if (audio.paused) audio.play().catch(() => setError(true))
    else audio.pause()
  }
  return <section className="section audio"><div className="section__container audio__container">
    <Button icon={playing ? 'pause' : 'play'} label={playing ? 'Pausar música' : 'Escuchar música'} onClick={toggle} type="outlined" />
    {error && <p role="status">No se pudo reproducir la música.</p>}
    <div className="audio__playlist" style={{width: '100%', maxWidth: 640, margin: '22px auto 0', padding: '18px 0 0', borderTop: '1px solid #d5c0c5', textAlign: 'center'}}>
      <h2 style={{fontSize: 'var(--card-subheading)', margin: '0 0 8px', lineHeight: 1.2}}>¿Qué canción no puede faltar?</h2>
      <p style={{fontSize: 'var(--card-body)', color: 'var(--vero-muted)', margin: '0 auto 14px', maxWidth: '32ch', lineHeight: 1.5}}>Ayúdanos a preparar la playlist de la fiesta de Vero.</p>
      <details onToggle={e => { if (e.currentTarget.open) setFormReady(true) }}>
        <summary className="button button--color-default" style={{display: 'list-item', listStylePosition: 'inside', margin: '0 auto', cursor: 'pointer', width: 'fit-content'}}>Sugerir una canción</summary>
        {formReady && <iframe title="Formulario para sugerir canciones para Vero" src={formularioCanciones + '?embedded=true'} width="100%" height="800" loading="lazy" style={{display: 'block', border: 0, borderRadius: 12, marginTop: 14, background: '#f1edf2'}} />}
        <p style={{fontSize: '0.83rem', marginTop: 10}}><a href={formularioCanciones} target="_blank" rel="noopener noreferrer">Abrir formulario en otra pestaña</a></p>
      </details>
    </div>
  </div></section>
}
