import { useEffect, useRef } from 'react'
import { animate, createScope, onScroll, stagger, utils } from '../../lib/anime.esm.min.js'
import { evento } from '../../invitacion'
import ActivityIcon from './ActivityIcon'
import './itinerary.css'

export default function Itinerary() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const scope = createScope({ root })
    scope.add(() => {
      animate(utils.$('.itinerary__activity'), {
        y: [12, 0],
        opacity: [0.6, 1],
        duration: 500,
        delay: stagger(70),
        ease: 'outQuad',
        autoplay: onScroll({ target: root.current, sync: 'play' }),
      })
    })
    return () => scope.revert()
  }, [])

  return (
    <section className="section itinerary" ref={root}>
      <div className="section__container">
        <h2 className="invitation-title">Itinerario</h2>
        <ol className="itinerary__list">
          {evento.itinerario.map(({ titulo, hora }) => (
            <li className="itinerary__item" key={titulo}>
              <ActivityIcon title={titulo} />
              <div className="itinerary__activity">
                <span className="itinerary__name">{titulo}</span>
                {hora && <time>{hora}</time>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
