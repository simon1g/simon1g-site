import { useEffect, useRef, useState } from 'react';

const TURNSTILE_SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

/**
 * Loads the Cloudflare Turnstile script and manages the widget lifecycle.
 */
export function useTurnstile(siteKey, action = 'guestbook') {
    const [token, setToken] = useState('');
    const [ready, setReady] = useState(false);
    const [loadFailed, setLoadFailed] = useState(false);
    const containerRef = useRef(null);
    const widgetIdRef = useRef(null);

    useEffect(() => {
        if (!siteKey) return undefined;

        let cancelled = false;
        let scriptElement;

        const renderWidget = () => {
            if (cancelled || !window.turnstile || !containerRef.current || widgetIdRef.current !== null) return;

            widgetIdRef.current = window.turnstile.render(containerRef.current, {
                sitekey: siteKey,
                action,
                callback: (nextToken) => {
                    setLoadFailed(false);
                    setToken(nextToken);
                },
                'expired-callback': () => setToken(''),
                'error-callback': () => {
                    setToken('');
                    setLoadFailed(true);
                },
            });
            setReady(true);
        };

        const handleScriptLoad = () => renderWidget();
        const handleScriptError = () => setLoadFailed(true);
        const existingScript = document.querySelector(
            'script[src^="https://challenges.cloudflare.com/turnstile/v0/api.js"]'
        );

        if (window.turnstile) {
            renderWidget();
        } else {
            scriptElement = existingScript || document.createElement('script');
            if (!existingScript) {
                scriptElement.src = TURNSTILE_SCRIPT_SRC;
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
            if (widgetIdRef.current !== null && window.turnstile) {
                window.turnstile.remove(widgetIdRef.current);
                widgetIdRef.current = null;
            }
        };
    }, [siteKey, action]);

    const reset = () => {
        setToken('');
        if (widgetIdRef.current !== null && window.turnstile) {
            window.turnstile.reset(widgetIdRef.current);
        }
    };

    return {
        containerRef,
        token,
        ready,
        loadFailed,
        reset,
    };
}
