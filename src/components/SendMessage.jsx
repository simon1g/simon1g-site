import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import '../styles/sendmessage.css';

export default function SendMessage() {
    const { t } = useTranslation();
    const [iframeError, setIframeError] = useState(false);

    return (
        <div className="container section">
            <div className="send-message-container">
                <h2 className="section-title">{t('sendMessage.title')}</h2>

                <div className="glass-card about-card intro" style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
                    <p className="about-card-text">
                        {t('sendMessage.description')}
                    </p>
                </div>

                {!iframeError ? (
                    <div className="ngl-embed-wrapper">
                        <iframe
                            src="https://ngl.link/simon_1g"
                            title="NGL anonymous messages"
                            className="ngl-iframe"
                            loading="lazy"
                            onError={() => setIframeError(true)}
                            // Some browsers silently render a blank/blocked frame instead
                            // of firing onError, so this is a best-effort check only —
                            // visually confirm it actually loads on your real domain.
                        />
                    </div>
                ) : (
                    <div className="ngl-card">
                        <p className="ngl-text">{t('sendMessage.openPrompt')}</p>
                        <a
                            href="https://ngl.link/simon_1g"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ngl-button"
                        >
                            {t('sendMessage.openNgl')}
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
}
