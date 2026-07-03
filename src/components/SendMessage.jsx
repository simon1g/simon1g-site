import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import '../styles/sendmessage.css';

export default function SendMessage() {
    const { t } = useTranslation();
    const [loading, setLoading] = useState(true);

    const handleLoad = () => {
        setLoading(false);
    };

    return (
        <div className="container section">
            <div className="send-message-container">
                <h2 className="section-title">{t('sendMessage.title')}</h2>
                
                <div className="glass-card about-card intro" style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
                    <p className="about-card-text">
                        {t('sendMessage.description')}
                    </p>
                </div>

                <div className="form-wrapper">
                    {loading && (
                        <div className="form-loading-overlay">
                            <div className="form-spinner"></div>
                            <span className="form-loading-text">{t('common.loading')}</span>
                        </div>
                    )}
                    <iframe
                        src="https://docs.google.com/forms/d/e/1FAIpQLSd303onQDsRW7ZKZDPh62yGU-TMjlFJzKIggBsB5YVf-DQkPA/viewform?embedded=true"
                        className="form-iframe"
                        onLoad={handleLoad}
                        title="Google Form Message Wrapper"
                    >
                        {t('common.loading')}
                    </iframe>
                </div>
            </div>
        </div>
    );
}
