import { useEffect, useRef, type CSSProperties } from 'react'
import { evento } from '../../invitacion'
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

export default function Head({ title }: { title: string }) {
  const header = useRef<HTMLElement>(null)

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
        <h1 className="head__title">
          <span className="head__name">{evento.nombre}</span>{' '}{title}
        </h1>
        <div className="head__divider" aria-hidden="true">
          <svg width="135" height="52" viewBox="0 0 135 52" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.6399 2.31389C16.2559 2.31389 14.9239 2.43589 13.6299 2.67789C7.83391 3.75989 1.6489 8.29089 1.0449 14.8559C0.5569 20.1479 4.0879 25.7259 9.6329 28.4189C10.2939 28.7399 11.0949 29.0319 11.9999 29.2939C12.2549 28.2829 12.6669 27.3009 13.2599 26.3809C21.2839 13.9239 34.9699 19.1339 42.4119 23.3489C44.1789 24.3489 45.8079 25.2559 47.3919 26.1359C51.3109 24.5499 55.0869 22.7379 58.7209 20.8379C50.2209 15.2649 41.4479 9.75789 32.2389 5.84789C26.6409 3.47089 21.8979 2.31389 17.6399 2.31389ZM12.9629 29.5529C19.1449 31.0879 29.0789 31.4119 33.9219 30.3629C38.1589 29.4449 42.2479 28.1479 46.1909 26.6119C44.8289 25.8549 43.4239 25.0709 41.9199 24.2199C34.7829 20.1779 21.6799 15.1569 14.0999 26.9229C13.5649 27.7519 13.1939 28.6379 12.9629 29.5529ZM48.5159 26.7579C52.1099 28.7499 55.6029 30.6879 60.0929 33.3579C62.9229 31.5319 65.6509 29.6349 68.3479 27.7599C68.4949 27.6569 68.6419 27.5539 68.7889 27.4519C68.7719 27.4399 68.7529 27.4279 68.7349 27.4159C66.6679 26.0759 64.5959 24.7089 62.5149 23.3349C61.5719 22.7139 60.6259 22.0889 59.6779 21.4659C56.0969 23.3519 52.3779 25.1599 48.5159 26.7579ZM61.0499 33.9299C63.9179 35.6489 67.1979 37.6699 71.1459 40.1779C72.6449 39.0999 74.1279 38.0119 75.5869 36.9419C76.8739 35.9969 78.1479 35.0629 79.4039 34.1549C76.5009 32.3939 73.2889 30.3609 69.6969 28.0389C69.4379 28.2189 69.1789 28.3999 68.9179 28.5799C66.3459 30.3699 63.7429 32.1799 61.0499 33.9299ZM100.924 24.4019C104.797 24.4019 109.031 25.3129 111.271 28.0959C114.037 31.5319 114.815 35.0699 113.583 38.6099C113.33 39.3379 112.992 40.0469 112.586 40.7309C117.156 38.7639 122.804 34.6319 124.276 29.5109C125.347 25.7879 124.123 22.0039 120.637 18.2639C116.466 13.7869 104.643 11.8689 100.378 12.7809C88.4949 15.3149 79.6769 21.1179 70.5859 27.4219C74.2019 29.7549 77.4149 31.7749 80.2989 33.5119C85.4009 29.8579 90.1879 26.7309 94.3619 25.3299C95.9239 24.8059 98.3439 24.4019 100.924 24.4019ZM81.2349 34.0719C95.6359 42.6409 101.695 43.8599 109.996 41.6469C110.314 41.5619 110.646 41.4619 110.989 41.3459C111.696 40.3799 112.265 39.3529 112.639 38.2809C113.75 35.0879 113.027 31.8729 110.492 28.7229C107.063 24.4639 98.3599 25.0429 94.6809 26.2789C90.7249 27.6059 86.1389 30.5739 81.2349 34.0719ZM42.5689 34.1659C40.3799 34.1659 38.2409 35.3539 36.4529 37.5889C35.4629 38.8249 35.1149 40.4379 35.4729 42.1309C35.6449 42.9479 35.9709 43.7399 36.4299 44.4839C37.4129 44.1519 38.3899 43.7909 39.3559 43.4339C40.2409 43.1069 41.1219 42.7819 42.0029 42.4789C44.3919 41.6569 46.6689 40.7179 48.8559 39.6899C48.8019 39.2879 48.7049 38.8859 48.5649 38.4859C47.8049 36.3019 45.8559 34.6409 43.6029 34.2549C43.2589 34.1959 42.9129 34.1659 42.5689 34.1659ZM12.7709 30.5239C12.2809 33.9159 13.5629 37.5419 15.5719 39.9919C18.3539 43.3859 22.9139 45.5439 28.0829 45.9109C30.5709 46.0879 33.0329 45.5619 35.4549 44.8019C35.0009 44.0199 34.6749 43.1919 34.4949 42.3379C34.0729 40.3469 34.4919 38.4379 35.6719 36.9639C38.7829 33.0749 42.0839 32.9769 43.7719 33.2689C46.3789 33.7159 48.6309 35.6349 49.5099 38.1569C49.6349 38.5149 49.7289 38.8779 49.7949 39.2409C53.0859 37.6399 56.1779 35.8449 59.1489 33.9609C54.8199 31.3949 51.4129 29.5059 47.8929 27.5559C47.7039 27.4509 47.5149 27.3459 47.3249 27.2409C43.1009 28.9269 38.7059 30.3489 34.1329 31.3399C29.2119 32.4069 19.1369 32.0789 12.7709 30.5239ZM72.0559 40.7559C84.8209 48.8579 89.4959 51.2989 99.3069 49.0669C102.4 48.3639 106.853 45.9949 109.861 42.7159C101.024 44.9669 94.2489 43.0669 80.3349 34.7169C78.9699 35.6999 77.5819 36.7179 76.1789 37.7479C74.8229 38.7429 73.4469 39.7529 72.0559 40.7559ZM37.0299 45.3369C37.9179 46.4509 39.1239 47.4289 40.5759 48.1829C47.7709 51.9219 56.2229 50.3909 66.4059 43.5009C67.6999 42.6249 68.9899 41.7219 70.2709 40.8069C66.2869 38.2799 62.9919 36.2549 60.1119 34.5339C56.8829 36.5979 53.5149 38.5649 49.9009 40.3019C49.9419 42.1739 49.2169 44.0409 47.7839 45.6399C47.5999 45.8469 47.2839 45.8629 47.0779 45.6789C46.8729 45.4949 46.8549 45.1789 47.0399 44.9729C48.1969 43.6799 48.8279 42.2399 48.9019 40.7729C46.8019 41.7449 44.6169 42.6369 42.3289 43.4239C41.4549 43.7249 40.5799 44.0479 39.7029 44.3719C38.8189 44.6989 37.9289 45.0279 37.0299 45.3369ZM48.7059 51.1759C45.6699 51.1759 42.8139 50.4719 40.1149 49.0709C38.4159 48.1879 37.0209 47.0159 36.0269 45.6709C33.4239 46.5069 30.7499 47.1019 28.0129 46.9079C22.5699 46.5219 17.7539 44.2319 14.7989 40.6259C12.6119 37.9589 11.2299 33.9899 11.8029 30.2689C10.8009 29.9869 9.91791 29.6689 9.19491 29.3179C3.28491 26.4469 -0.477102 20.4619 0.0488978 14.7639C0.698898 7.70489 7.2809 2.84589 13.4459 1.69489C18.9269 0.669891 25.0239 1.69789 32.6299 4.92689C42.0839 8.94188 51.0509 14.6059 59.7319 20.3049C63.7059 18.1959 67.5119 15.9949 71.1539 13.8889C76.0209 11.0739 80.6199 8.41489 85.0649 6.27289C100.331 -1.08411 121.254 -4.13211 134.186 9.37589C134.377 9.57489 134.37 9.89189 134.171 10.0829C133.972 10.2739 133.656 10.2659 133.464 10.0669C120.901 -3.05412 100.45 -0.0321126 85.4989 7.17389C81.0879 9.29989 76.5059 11.9489 71.6539 14.7549C68.1499 16.7809 64.4959 18.8939 60.6839 20.9309C61.4799 21.4549 62.2739 21.9789 63.0649 22.5009C65.1439 23.8729 67.2149 25.2389 69.2779 26.5769C69.4119 26.6629 69.5449 26.7489 69.6769 26.8349C78.9739 20.3819 87.9459 14.4099 100.169 11.8029C104.568 10.8609 116.821 12.7029 121.369 17.5819C125.11 21.5969 126.412 25.7039 125.237 29.7869C123.522 35.7509 116.544 40.4299 111.59 42.1949C108.469 46.2519 103.123 49.2249 99.5269 50.0419C89.2759 52.3729 84.1799 49.6439 71.1809 41.3859C69.7869 42.3849 68.3799 43.3729 66.9669 44.3289C60.2089 48.9009 54.1659 51.1749 48.7059 51.1759Z" fill="url(#paint0_linear_193_7860)"/>
              <defs>
                  <linearGradient id="paint0_linear_193_7860" x1="0" y1="25.5879" x2="134.325" y2="25.5879" gradientUnits="userSpaceOnUse">
                      <stop stopColor="var(--primary-color)"/>
                      <stop offset="1" stopColor="var(--secondary-color)"/>
                  </linearGradient>
              </defs>
          </svg>
        </div>
        <a className="head__date-link" href="#fecha" aria-label="Ver la fecha de la celebración">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 4v15m-7-7 7 7 7-7" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </header>
  )
}
