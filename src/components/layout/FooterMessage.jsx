import React, { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

const FooterMessage = () => {
    const { t } = useTranslation();

    // Memoize messages to prevent infinite re-renders or effect triggers
    const messages = useMemo(() => {
        const msgs = t('footer.messages', { returnObjects: true });
        return Array.isArray(msgs) ? msgs : [];
    }, [t]);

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
    }, [messages]);

    return (
        <div className="footer-message-container">
            {currentMessage && (
                <span key={key} className="footer-message-text">
                    {currentMessage}
                </span>
            )}
        </div>
    );
};

export default FooterMessage;
