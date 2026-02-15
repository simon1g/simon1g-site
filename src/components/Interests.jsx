import React from 'react';
import { Telescope, Code, Palette, Gamepad2, Mountain, Bike, Star, Tv, Utensils } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import '../styles/interests.css';

export default function Interests() {
    const { t } = useTranslation();
    const interests = [
        { name: t('about.interests.astronomy.name'), icon: <Star size={32} /> },
        { name: t('about.interests.astrophotography.name'), icon: <Telescope size={32} /> },
        { name: t('about.interests.programming.name'), icon: <Code size={32} /> },
        { name: t('about.interests.pixelArt.name'), icon: <Palette size={32} /> },
        { name: t('about.interests.gaming.name'), icon: <Gamepad2 size={32} /> },
        { name: t('about.interests.hiking.name'), icon: <Mountain size={32} /> },
        { name: t('about.interests.cycling.name'), icon: <Bike size={32} /> },
        { name: t('about.interests.anime.name'), icon: <Tv size={32} /> },
        { name: t('about.interests.cooking.name'), icon: <Utensils size={32} /> },
    ];

    return (
        <div className="container section">
            <h2 className="section-title">{t('about.title')}</h2>

            <p style={{
                textAlign: 'center',
                maxWidth: '700px',
                margin: '0 auto 3rem auto',
                fontSize: '1.2rem',
                color: 'var(--text-secondary)',
                lineHeight: '1.6'
            }}>
                {t('about.intro')}
            </p>

            <div className="interests-container">
                {interests.map((item) => (
                    <div key={item.name} className="interest-item">
                        <div className="interest-icon">
                            {item.icon}
                        </div>
                        <span className="interest-name">{item.name}</span>
                    </div>
                ))}
            </div>
            <p style={{
                textAlign: 'center',
                maxWidth: '900px',
                margin: '0 auto 3rem auto',
                fontSize: '1.2rem',
                color: 'var(--text-secondary)',
                lineHeight: '1.6',
                marginTop: '30px'
            }}>
                {t('about.bio')}
            </p>
        </div>
    );
}
