import React from 'react';
import Icon from '../Icons';
import './loading.css';
import letterTexture from '../../assets/images/papel-lavanda.webp';

const Loading: React.FC = () => {
    return (
        <section className="loading section">
            <img 
                fetchPriority="high"
                src={letterTexture} 
                alt="" 
                loading="eager" 
                className="loading__bg" 
            />
            <div className="section__container loading__container">
                <Icon name="heart" className="loading__svg" size={64} />
                <p>Cargando...</p>
            </div>
        </section>
    );
};

export default Loading;
