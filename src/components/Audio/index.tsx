import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react'
import Icon from '../Icons'
import './audio.css'

const formularioCanciones = 'https://docs.google.com/forms/d/e/1FAIpQLSew3Mkw-103mIjNrp7ZB2TSu6jv18jyesNwDJLpUDKCOQWP9A/viewform'
const audioEvents = ['play', 'pause', 'ended', 'timeupdate', 'durationchange', 'seeked', 'error']

type AudioProps = { audioRef: RefObject<HTMLAudioElement | null>, title: string }

function formatTime(seconds: number) {
  return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0')
}

function Player({ audioRef, title }: AudioProps) {
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const atEnd = duration > 0 && time >= duration

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const sync = () => {
      setPlaying(!audio.paused && !audio.ended && !audio.error)
      setTime(Math.floor(audio.currentTime))
      setDuration(Number.isFinite(audio.duration) ? Math.floor(audio.duration) : 0)
      if (audio.error) setError(true)
    }
    sync()
    for (const event of audioEvents) audio.addEventListener(event, sync)
    return () => { for (const event of audioEvents) audio.removeEventListener(event, sync) }
  }, [audioRef])

  function toggle() {
    const audio = audioRef.current
    if (!audio) return
    setError(false)
    if (audio.error) audio.load()
    if (audio.paused) {
      // La duración estimada del MP3 puede variar al buscar el último segundo.
      if (atEnd) audio.currentTime = 0
      audio.play().catch(reason => {
        if (reason.name !== 'AbortError') setError(true)
      })
    } else audio.pause()
  }

  function seek(seconds: number) {
    if (!audioRef.current) return
    audioRef.current.currentTime = seconds === duration ? audioRef.current.duration : seconds
    setTime(seconds)
  }

  const status = playing ? 'Reproduciendo' : atEnd ? 'Finalizada' : 'En pausa'
  return <div className="player" role="group" aria-label="Música de la invitación">
    <div className="player__main">
      <button type="button" className="player__toggle" onClick={toggle}
        aria-label={playing ? 'Pausar música' : 'Escuchar música'}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          {playing ? <>
            <rect x="5" y="3" width="5" height="18" rx="1.6" />
            <rect x="14" y="3" width="5" height="18" rx="1.6" />
          </> : <path d="M6 4.4a1.5 1.5 0 0 1 2.27-1.29l12.6 7.6a1.5 1.5 0 0 1 0 2.58l-12.6 7.6A1.5 1.5 0 0 1 6 19.6Z" />}
        </svg>
      </button>
      <div>
        <span className="player__status">
          {playing ? <span className="player__bars" aria-hidden="true"><i /><i /><i /><i /><i /></span>
            : <Icon name="music-notes" size={16} />}
          {status}
        </span>
        <span className="player__title">{title}</span>
      </div>
    </div>
    <div className="player__timeline">
      <span>{formatTime(time)}</span>
      <input type="range" min="0" max={duration} value={time} disabled={!duration}
        aria-label="Posición de la canción" aria-valuetext={formatTime(time) + ' de ' + formatTime(duration)}
        style={{ '--progress': (duration ? time / duration * 100 : 0) + '%' } as CSSProperties}
        onChange={e => seek(e.currentTarget.valueAsNumber)} />
      <span>{duration ? formatTime(duration) : '–:––'}</span>
    </div>
    {error && <p role="status">No se pudo reproducir la música. Vuelve a intentarlo.</p>}
  </div>
}

function SongRequest() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [form, setForm] = useState<'idle' | 'loading' | 'ready'>('idle')

  function openForm() {
    // Cargar solo al abrir y conservar las respuestas si el invitado vuelve.
    if (form === 'idle') setForm('loading')
    dialog.current?.showModal()
  }

  return <div className="audio__playlist">
    <h2>¿Qué canción no puede faltar?</h2>
    <p>Ayúdanos a preparar la playlist de la fiesta de Vero.</p>
    <button type="button" className="audio__suggest" aria-haspopup="dialog" onClick={openForm}>
      <Icon name="music-notes" size={22} /> Sugerir una canción
    </button>
    <dialog className="song-dialog" ref={dialog} aria-labelledby="song-dialog-title"
      onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }}>
      <header>
        <Icon name="music-notes" size={24} />
        <h2 id="song-dialog-title">Sugerir una canción</h2>
        <button type="button" aria-label="Cerrar formulario" onClick={() => dialog.current?.close()}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="m6 6 12 12M6 18 18 6" />
          </svg>
        </button>
      </header>
      <div className="song-dialog__body">
        {form === 'loading' && <span role="status">Cargando formulario…</span>}
        {form !== 'idle' && <iframe title="Formulario para sugerir canciones para Vero"
          src={formularioCanciones + '?embedded=true'} onLoad={() => setForm('ready')} />}
      </div>
      <footer>
        <a href={formularioCanciones} target="_blank" rel="noopener noreferrer">
          Abrir en otra pestaña
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 18 18 6M7 6h11v11" />
          </svg>
        </a>
      </footer>
    </dialog>
  </div>
}

export default function Audio(props: AudioProps) {
  return <section className="section audio">
    <div className="section__container audio__container">
      <Player {...props} />
      <SongRequest />
    </div>
  </section>
}
