import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Icon from '../Icons'
import CoverTitle from '../CoverTitle'
import fondo from '../../assets/images/rapunzel/01-fondo.webp'
import flores from '../../assets/images/rapunzel/01b-terreno-y-flores.webp'
import castillo from '../../assets/images/rapunzel/02-castillo.webp'
import rapunzel from '../../assets/images/rapunzel/03-rapunzel.webp'
import faroles from '../../assets/images/rapunzel/04-faroles.webp'
import './head.css'

const layers = [
  { src: fondo, depth: 0.12 },
  { src: flores, depth: 0.32 },
  { src: castillo, depth: 0.4 },
  { src: rapunzel, depth: 0.7 },
  { src: faroles, depth: 1 },
]

export default function Head() {
  const header = useRef<HTMLElement>(null)
  const [dateOpened, setDateOpened] = useState(false)

  useEffect(() => {
    const element = header.current
    if (!element) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let pointer: PointerEvent | null = null

    function update() {
      frame = 0
      if (!element || motion.matches) return
      const box = element.getBoundingClientRect()
      if (box.bottom <= 0 || box.top >= window.innerHeight) return

      const x = pointer ? (pointer.clientX - box.left) / box.width - 0.5 : 0
      const y = pointer ? (pointer.clientY - box.top) / box.height - 0.5 : 0
      element.style.setProperty('--pan-x', Math.max(-0.5, Math.min(0.5, x)) * 4 + '%')
      element.style.setProperty('--pan-y', Math.max(-0.5, Math.min(0.5, y)) * 3 + '%')
      element.style.setProperty('--scroll-offset', Math.max(0, -box.top) * 0.22 + 'px')
    }

    function schedule() {
      if (!frame && !motion.matches) frame = requestAnimationFrame(update)
    }
    function track(event: PointerEvent) {
      pointer = event
      schedule()
    }
    function resetPointer() {
      pointer = null
      schedule()
    }

    element.addEventListener('pointermove', track)
    element.addEventListener('pointerleave', resetPointer)
    element.addEventListener('pointercancel', resetPointer)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    motion.addEventListener('change', resetPointer)
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      element.removeEventListener('pointermove', track)
      element.removeEventListener('pointerleave', resetPointer)
      element.removeEventListener('pointercancel', resetPointer)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      motion.removeEventListener('change', resetPointer)
    }
  }, [])

  return (
    <header className="head" ref={header}>
      <div className="head__scene" aria-hidden="true">
        {layers.map(({ src, depth }) => (
          <img key={src} src={src} alt="" draggable={false}
            style={{ '--depth': depth } as CSSProperties} />
        ))}
      </div>
      <div className="head__caption">
        <CoverTitle />
        <a
          className={dateOpened ? 'head__date-link' : 'head__date-link gold-pulse'}
          href="#fecha"
          aria-label="Ver la fecha de la celebración"
          onClick={() => setDateOpened(true)}
        >
          <Icon name="arrow-down" />
        </a>
      </div>
    </header>
  )
}
