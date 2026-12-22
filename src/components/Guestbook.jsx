import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import '../styles/guestbook.css';

const errorKeys = {
    unavailable: 'unavailable',
    rate_limited: 'rateLimited',
    invalid_entry: 'invalidEntry',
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
    const [status, setStatus] = useState('');

    useEffect(() => {
        const controller = new AbortController();
        fetch('/api/guestbook', { signal: controller.signal })
            .then(async (response) => {
                const data = await response.json();
                if (!response.ok) throw new Error(data.error || 'unavailable');
                return data.entries;
            })
            .then(setEntries)
            .catch((error) => {
                if (error.name !== 'AbortError') setStatus(t(`guestbook.errors.${errorKeys[error.message] || 'loadFailed'}`));
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });

        return () => controller.abort();
    }, [t]);

    async function handleSubmit(event) {
        event.preventDefault();
        setSubmitting(true);
        setStatus('');

        try {
            const response = await fetch('/api/guestbook', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, message }),
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.error || 'unavailable');

            setEntries((currentEntries) => [data.entry, ...currentEntries].slice(0, 100));
            setName('');
            setMessage('');
            setStatus(t('guestbook.success'));
        } catch (error) {
            setStatus(t(`guestbook.errors.${errorKeys[error.message] || 'submitFailed'}`));
        } finally {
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

                <div
                    className="cf-turnstile guestbook-turnstile-placeholder"
                    data-sitekey="ADD_TURNSTILE_SITE_KEY"
                >
                    {t('guestbook.turnstilePlaceholder')}
                </div>

                <button className="home-btn" type="submit" disabled={submitting}>
                    {submitting ? t('guestbook.submitting') : t('guestbook.submit')}
                </button>
                <p className="guestbook-status" role="status" aria-live="polite">{status}</p>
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
