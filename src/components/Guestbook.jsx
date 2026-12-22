import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import '../styles/guestbook.css';

const errorKeys = {
    unavailable: 'unavailable',
    rate_limited: 'rateLimited',
    invalid_entry: 'invalidEntry',
    turnstile_required: 'turnstileRequired',
    turnstile_failed: 'turnstileFailed',
    turnstile_unavailable: 'unavailable',
};

function formatDate(timestamp, language) {
    return new Intl.DateTimeFormat(language, {
        dateStyle: 'medium',
        timeStyle: 'short',
    }).format(new Date(timestamp));
}

export default function Guestbook() {
    const { t, i18n } = useTranslation();
    const [entries, setEntries] = useState([]);
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [statusKey, setStatusKey] = useState('');
    const [loadFailed, setLoadFailed] = useState(false);
    const [turnstileSiteKey, setTurnstileSiteKey] = useState('');
    const [turnstileToken, setTurnstileToken] = useState('');
    const [turnstileReady, setTurnstileReady] = useState(false);
    const [turnstileLoadFailed, setTurnstileLoadFailed] = useState(false);
    const turnstileContainer = useRef(null);
    const turnstileWidgetId = useRef(null);

    useEffect(() => {
        if (!turnstileSiteKey) return undefined;

        let cancelled = false;
        let scriptElement;
        const renderWidget = () => {
            if (cancelled || !window.turnstile || !turnstileContainer.current || turnstileWidgetId.current !== null) return;

            turnstileWidgetId.current = window.turnstile.render(turnstileContainer.current, {
                sitekey: turnstileSiteKey,
                action: 'guestbook',
                callback: (token) => {
                    setTurnstileLoadFailed(false);
                    setTurnstileToken(token);
                },
                'expired-callback': () => setTurnstileToken(''),
                'error-callback': () => {
                    setTurnstileToken('');
                    setTurnstileLoadFailed(true);
                },
            });
            setTurnstileReady(true);
        };
        const handleScriptLoad = () => renderWidget();
        const handleScriptError = () => setTurnstileLoadFailed(true);
        const existingScript = document.querySelector('script[src^="https://challenges.cloudflare.com/turnstile/v0/api.js"]');

        if (window.turnstile) {
            renderWidget();
        } else {
            scriptElement = existingScript || document.createElement('script');
            if (!existingScript) {
                scriptElement.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
                scriptElement.async = true;
                scriptElement.defer = true;
                document.head.appendChild(scriptElement);
            }
            scriptElement.addEventListener('load', handleScriptLoad);
            scriptElement.addEventListener('error', handleScriptError);
        }

        return () => {
            cancelled = true;
            scriptElement?.removeEventListener('load', handleScriptLoad);
            scriptElement?.removeEventListener('error', handleScriptError);
            if (turnstileWidgetId.current !== null && window.turnstile) {
                window.turnstile.remove(turnstileWidgetId.current);
                turnstileWidgetId.current = null;
            }
        };
    }, [turnstileSiteKey]);

    useEffect(() => {
        const controller = new AbortController();
        fetch('/api/guestbook', { signal: controller.signal })
            .then(async (response) => {
                const data = await response.json();
                if (!response.ok) throw new Error(data.error || 'unavailable');
                setTurnstileSiteKey(data.turnstileSiteKey || '');
                return data.entries;
            })
            .then(setEntries)
            .catch((error) => {
                if (error.name !== 'AbortError') {
                    setLoadFailed(true);
                    setStatusKey(`guestbook.errors.${errorKeys[error.message] || 'loadFailed'}`);
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });

        return () => controller.abort();
    }, []);

    async function handleSubmit(event) {
        event.preventDefault();
        if (!turnstileToken || submitting) return;

        setSubmitting(true);
        setStatusKey('');

        try {
            const response = await fetch('/api/guestbook', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, message, turnstileToken }),
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.error || 'unavailable');

            setEntries((currentEntries) => [data.entry, ...currentEntries].slice(0, 100));
            setName('');
            setMessage('');
            setStatusKey('guestbook.success');
        } catch (error) {
            setStatusKey(`guestbook.errors.${errorKeys[error.message] || 'submitFailed'}`);
        } finally {
            setTurnstileToken('');
            if (turnstileWidgetId.current !== null && window.turnstile) {
                window.turnstile.reset(turnstileWidgetId.current);
            }
            setSubmitting(false);
        }
    }

    return (
        <div className="container section guestbook">
            <h1 className="section-title">{t('guestbook.title')}</h1>
            <p className="guestbook-intro">{t('guestbook.description')}</p>

            <form className="glass-card guestbook-form" onSubmit={handleSubmit}>
                <label htmlFor="guestbook-name">{t('guestbook.name')}</label>
                <input
                    id="guestbook-name"
                    name="name"
                    type="text"
                    autoComplete="nickname"
                    maxLength={32}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                />

                <label htmlFor="guestbook-message">{t('guestbook.message')}</label>
                <textarea
                    id="guestbook-message"
                    name="message"
                    rows={4}
                    maxLength={500}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    required
                />

                <div className="guestbook-actions">
                    <button
                        className="home-btn"
                        type="submit"
                        disabled={submitting || !turnstileToken}
                        aria-busy={submitting}
                    >
                        {submitting ? t('guestbook.submitting') : t('guestbook.submit')}
                    </button>
                    <div className="guestbook-turnstile">
                        {!loading && !loadFailed && !turnstileSiteKey && (
                            <p className="guestbook-turnstile-message">{t('guestbook.turnstileMissingSiteKey')}</p>
                        )}
                        {turnstileSiteKey && !turnstileReady && !turnstileLoadFailed && (
                            <p className="guestbook-turnstile-message">{t('guestbook.turnstileLoading')}</p>
                        )}
                        {turnstileLoadFailed && <p className="guestbook-turnstile-message" role="alert">{t('guestbook.errors.unavailable')}</p>}
                        <div ref={turnstileContainer} />
                    </div>
                </div>
                <p className="guestbook-status" role="status" aria-live="polite">{statusKey ? t(statusKey) : ''}</p>
            </form>

            <section className="guestbook-entries" aria-labelledby="guestbook-entries-title">
                <h2 id="guestbook-entries-title">{t('guestbook.entries')}</h2>
                {loading && <p>{t('guestbook.loading')}</p>}
                {!loading && entries.length === 0 && <p>{t('guestbook.empty')}</p>}
                {entries.map((entry) => (
                    <article className="glass-card guestbook-entry" key={entry.id}>
                        <div className="guestbook-entry-header">
                            <h3>{entry.name}</h3>
                            <time dateTime={new Date(entry.created_at).toISOString()}>
                                {formatDate(entry.created_at, i18n.resolvedLanguage || 'en')}
                            </time>
                        </div>
                        <p>{entry.message}</p>
                    </article>
                ))}
            </section>
        </div>
    );
}
