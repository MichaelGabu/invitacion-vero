import { evento } from '../../invitacion'
import { useEffect, useRef } from "react";
import { createScope, utils, animate, onScroll, type Scope, stagger } from '../../lib/anime.esm.min.js';
import './itinerary.css';
import Icon, { type IconName } from '../Icons';
import { OrnamentBottom } from '../Ornaments';
import texture from '../../assets/images/itinerary-texture.webp';

const activityIcons: Readonly<Partial<Record<string, IconName>>> = {
    bienvenida: 'door-open',
    'entrada de vero': 'crown-simple',
    fotos: 'camera',
    brindis: 'cheers',
    cena: 'fork-knife',
    'vals y fiesta': 'music-notes',
    despedida: 'hand-heart',
};

const Itinerary = () => {
    const root = useRef<HTMLDivElement>(null);
    const scope = useRef<Scope | null>(null);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        scope.current = createScope({ root })
        scope.current.add(() => {
            const $title = utils.$('.itinerary__title');
            const $ornamentTop = utils.$('.itinerary__ornament-top');
            const $ornamentBottom = utils.$('.itinerary__ornament-bottom');
            const $items = utils.$('.itinerary__item');

            utils.set($title, {
                y: 100,
                opacity: 0,
                filter: 'blur(2px)'
            });
            animate($title, {
                y: [100, 0],
                opacity: [0, 1],
                filter: ['blur(2px)', 'blur(0px)'],
                duration: 1000,
                delay: 0,
                ease: 'easeOutQuad',
                autoplay: onScroll({
                    enter: 'bottom-=10% top',
                    leave: 'top+=10% bottom',
                    debug: false,
                })
            });
            utils.set($ornamentTop, {
                scale: 0,
                filter: 'blur(2px)'
            });
            animate($ornamentTop, {
                scale: [0, 1],
                filter: ['blur(2px)', 'blur(0px)'],
                duration: 1000,
                delay: 0,
                ease: 'easeOut',
                autoplay: onScroll({
                    enter: 'bottom-=10% top',
                    leave: 'top+=10% bottom',
                    debug: false,
                })
            });
            utils.set($ornamentBottom, {
                scale: 0,
                filter: 'blur(2px)'
            });
            animate($ornamentBottom, {
                scale: [0, 1],
                filter: ['blur(2px)', 'blur(0px)'],
                duration: 1000,
                delay: 0,
                ease: 'easeOut',
                autoplay: onScroll({
                    enter: 'bottom-=10% top',
                    leave: 'top+=10% bottom',
                    debug: false,
                })
            });            
            utils.set($items, {
                y: 100,
                opacity: 0,
                filter: 'blur(2px)'
            });
            animate($items, {
                y: [100, 0],
                opacity: [0, 1],
                filter: ['blur(2px)', 'blur(0px)'],
                duration: 1000,
                delay: stagger(100, { start: 0 } ),
                ease: 'easeOutQuad',
                autoplay: onScroll({
                    enter: 'bottom-=10% top',
                    leave: 'top+=10% bottom',
                    debug: false,
                })
            });
        });

        return () => scope.current?.revert();
    }, []);

    return (
        <section className="section itinerary" ref={root}>
            <div className="section__container itinerary__container">
                <figure className="itinerary__texture">
                    <img className="itinerary__texture-image" src={texture} alt="" />
                </figure>
                
                <header className="itinerary__head">
                    <h2 className="itinerary__title">Itinerario</h2>
                </header>

                <Icon name="sun" className="sol" size={34} />
                <ul className="itinerary__list">
                    {evento.itinerario.map((item, index) => (
                        <li className="itinerary__item" key={index}>
                            <div className="itinerary__item-content">
                                <div className="itinerary__item-head">
                                    <h3 className="itinerary__item-title">{item.titulo}</h3>
                                    <time className="itinerary__item-time">{item.hora}</time>
                                </div>
                                <p className="itinerary__item-description">{item.descripcion}</p>
                            </div>

                            <div className="itinerary__item-icon">
                                <div className="itinerary__item-icon-wrapper">
                                    <Icon name={activityIcons[item.titulo.trim().toLowerCase()] ?? 'sparkle'}
                                        className="itinerary__item-icon-icon" size={25} />
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
                <OrnamentBottom className="itinerary__ornament-bottom" />
            </div>
        </section>
    );
};

export default Itinerary;
