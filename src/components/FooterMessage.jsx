import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const FooterMessage = () => {
    const { t, i18n } = useTranslation();
    const messages = t('footer.messages', { returnObjects: true }) || [];

    const [currentMessage, setCurrentMessage] = useState("");
    const [key, setKey] = useState(0);

    useEffect(() => {
        const showNextMessage = () => {
            if (messages.length === 0) return;
            const randomMsg = messages[Math.floor(Math.random() * messages.length)];
            setCurrentMessage(randomMsg);
            setKey(prev => prev + 1);
        };

        showNextMessage();
        const interval = setInterval(showNextMessage, 10000); // Change every 10s
        return () => clearInterval(interval);
    }, [i18n.language]); // Re-run when language changes or on mount

    return (
        <div className="footer-message-container">
            <div key={key} className="footer-message-text">
                {currentMessage}
            </div>
            <div className="footer-links">
                <a href="/privacy.html" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
            </div>
        </div>
    );
};

export default FooterMessage;
