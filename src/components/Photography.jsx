import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useGallery } from '../hooks/useGallery';
import Lightbox from './Lightbox';
import LazyImage from './LazyImage';
import '../styles/photography.css';

export default function Photography() {
    const { t } = useTranslation();
    const { images, loading } = useGallery('pics');
    const [selectedIndex, setSelectedIndex] = useState(null);

    // Common sizes attribute for the grid
    const sizes = "(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw";

    // Preload first 2 images
    useEffect(() => {
        if (images.length > 0) {
            images.slice(0, 2).forEach((img) => {
                const link = document.createElement('link');
                link.rel = 'preload';
                link.as = 'image';

                // Use srcset preloading if available
                if (img.srcSet) {
                    link.imagesrcset = img.srcSet;
                    link.imagesizes = sizes;
                } else {
                    link.href = img.src;
                }

                link.type = 'image/webp';
                document.head.appendChild(link);
            });
        }
    }, [images]);

    if (loading) {
        return (
            <div className="container section">
                <h2 className="section-title">{t('nav.photography')}</h2>
                <div className="photo-grid">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="photo-item skeleton-card" style={{ background: 'var(--card-bg)' }}></div>
                    ))}
                </div>
            </div>
        );
    }

    const hasImages = images && images.length > 0;
    const currentImage = selectedIndex !== null && hasImages ? images[selectedIndex] : null;

    const handlePrev = () => {
        if (!hasImages) return;
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
    };

    const handleNext = () => {
        if (!hasImages) return;
        setSelectedIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
    };

    return (
        <div className="container section">
            <h2 className="section-title">{t('nav.photography')}</h2>
            <div className="photo-grid">
                {images.map((img, index) => (
                    <div
                        key={img.src}
                        className="photo-item"
                        onClick={() => setSelectedIndex(index)}
                        role="button"
                        tabIndex={0}
                        aria-label={`Open photo ${index + 1}`}
                        onKeyDown={(e) => e.key === 'Enter' && setSelectedIndex(index)}
                    >
                        <LazyImage
                            src={img.src}
                            srcSet={img.srcSet}
                            sizes={sizes}
                            alt={`Photo ${index + 1}`}
                            className="photo-img"
                            fetchPriority={index < 2 ? 'high' : undefined}
                            loading={index < 2 ? 'eager' : 'lazy'}
                        />
                    </div>
                ))}
            </div>

            <Lightbox
                isOpen={selectedIndex !== null}
                onClose={() => setSelectedIndex(null)}
                imageSrc={currentImage?.src}
                altText={selectedIndex !== null ? `Photo ${selectedIndex + 1}` : ''}
                isPixelArt={false}
                onPrev={hasImages && images.length > 1 ? handlePrev : undefined}
                onNext={hasImages && images.length > 1 ? handleNext : undefined}
            />
        </div>
    );
}
