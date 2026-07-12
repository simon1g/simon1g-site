import React from 'react';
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

                <div className="tellonym-card">
                    <p className="tellonym-text">{t('sendMessage.openPrompt')}</p>
                    <a
                        href="https://tellonym.me/simon1g"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tellonym-button"
                    >
                        {t('sendMessage.openTellonym')}
                    </a>
                </div>
            </div>
        </div>
    );
}
