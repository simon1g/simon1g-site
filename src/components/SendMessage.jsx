import React from 'react';
import { ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import '../styles/sendmessage.css';

export default function SendMessage() {
    const { t } = useTranslation();

    return (
        <div className="container section">
            <div className="send-message-container">
                <h2 className="section-title">{t('sendMessage.title')}</h2>

                <div className="glass-card about-card intro" style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
                    <p className="about-card-text">
                        {t('sendMessage.description')}
                    </p>
                </div>

                <div className="ngl-card">
                    <p className="ngl-text">{t('sendMessage.openPrompt')}</p>
                    <a
                        href="https://ngl.link/simon_1g"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ngl-button"
                    >
                        <span>{t('sendMessage.openNgl')}</span>
                        <ExternalLink size={16} aria-hidden="true" />
                    </a>
                </div>
            </div>
        </div>
    );
}
