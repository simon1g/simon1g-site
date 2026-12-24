import React from 'react';
import buttonsHtml from '../../data/buttons.html?raw';
import { useSound } from '../../context/SoundContext';

function parseButtons(html) {
    const cleaned = html.replace(/<!--[\s\S]*?-->/g, '');
    const regex = /<a\b[^>]*\bhref\s*=\s*["']([^"']+)["'][^>]*>\s*<img\b[^>]*\bsrc\s*=\s*["']([^"']+)["'][^>]*\/?>\s*<\/a>/gi;
    const altRegex = /\balt\s*=\s*["']([^"']*)["']/i;
    const buttons = [];

    let match;
    while ((match = regex.exec(cleaned)) !== null) {
        const altMatch = match[0].match(altRegex);
        buttons.push({
            href: match[1],
            src: match[2],
            alt: altMatch ? altMatch[1] : '',
        });
    }

    return buttons;
}

export default function SiteButtons() {
    const { playHover, playClick } = useSound();
    const buttons = parseButtons(buttonsHtml);
    if (buttons.length === 0) return null;

    return (
        <section className="site-buttons-section" aria-label="Friend websites">
            <p className="site-buttons-label">friends!</p>
            <div className="site-buttons">
                {buttons.map((btn, idx) => (
                    <a
                        key={`${btn.href}-${idx}`}
                        href={btn.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={playHover}
                        onClick={playClick}
                    >
                        <img src={btn.src} alt={btn.alt} />
                    </a>
                ))}
            </div>
        </section>
    );
}
