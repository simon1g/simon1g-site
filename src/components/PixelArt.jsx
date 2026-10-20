import React, { useState, useEffect } from 'react';
import { useGallery } from '../hooks/useGallery';
import Lightbox from './Lightbox';
import LazyImage from './LazyImage';
import '../styles/pixelart.css';

export default function PixelArt() {
    const { images, loading } = useGallery('pixelart');
    const [selectedIndex, setSelectedIndex] = useState(null);

    // Preload first 2 images (above the fold)
    useEffect(() => {
        if (images.length > 0) {
            images.slice(0, 2).forEach((img) => {
                const link = document.createElement('link');
                link.rel = 'preload';
                link.as = 'image';
                link.href = img.src;
                link.type = 'image/webp';
                document.head.appendChild(link);
            });
        }
    }, [images]);

    if (loading) {
        return (
            <div className="container section">
                <h2 className="section-title">Pixel Art</h2>
                <div className="pixel-grid">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="pixel-item skeleton-card" style={{ background: 'var(--card-bg)' }}></div>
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
            <h2 className="section-title">Pixel Art</h2>
            <div className="pixel-grid">
                {images.map((img, index) => (
                    <div
                        key={img.src}
                        className="pixel-item"
                        onClick={() => setSelectedIndex(index)}
                        role="button"
                        tabIndex={0}
                        aria-label={`Open pixel art ${index + 1}`}
                        onKeyDown={(e) => e.key === 'Enter' && setSelectedIndex(index)}
                    >
                        <LazyImage
                            src={img.src}
                            srcSet={img.srcSet}
                            alt={`Pixel Art ${index + 1}`}
                            className="pixel-img"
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
                altText={selectedIndex !== null ? `Pixel Art ${selectedIndex + 1}` : ''}
                isPixelArt={true}
                onPrev={hasImages && images.length > 1 ? handlePrev : undefined}
                onNext={hasImages && images.length > 1 ? handleNext : undefined}
            />
        </div>
    );
}
