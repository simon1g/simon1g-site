import React, { useState, useEffect } from 'react';
import { useGallery } from '../hooks/useGallery';
import Lightbox from './Lightbox';
import LazyImage from './LazyImage';

/**
 * Shared gallery page component for Pixel Art, Photography, and Astrophotography.
 */
export default function Gallery({
    category,
    title,
    gridClass,
    itemClass,
    imgClass,
    itemLabelPrefix,
    altPrefix,
    isPixelArt = false,
    sizes,
}) {
    const { images, loading } = useGallery(category);
    const [selectedIndex, setSelectedIndex] = useState(null);

    // Preload first 2 images (above the fold) and clean up on unmount
    useEffect(() => {
        if (images.length === 0) return;

        const links = images.slice(0, 2).map((img) => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';

            if (sizes && img.srcSet) {
                link.imagesrcset = img.srcSet;
                link.imagesizes = sizes;
            } else {
                link.href = img.src;
            }

            link.type = 'image/webp';
            document.head.appendChild(link);
            return link;
        });

        return () => {
            links.forEach((link) => link.remove());
        };
    }, [images, sizes]);

    if (loading) {
        return (
            <div className="container section">
                <h2 className="section-title">{title}</h2>
                <div className={gridClass}>
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className={`${itemClass} skeleton-card`} style={{ background: 'var(--card-bg)' }}></div>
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
            <h2 className="section-title">{title}</h2>
            <div className={gridClass}>
                {images.map((img, index) => (
                    <div
                        key={img.src}
                        className={itemClass}
                        onClick={() => setSelectedIndex(index)}
                        role="button"
                        tabIndex={0}
                        aria-label={`Open ${itemLabelPrefix} ${index + 1}`}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setSelectedIndex(index);
                            }
                        }}
                    >
                        <LazyImage
                            src={img.src}
                            srcSet={img.srcSet}
                            sizes={sizes}
                            alt={`${altPrefix} ${index + 1}`}
                            className={imgClass}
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
                altText={selectedIndex !== null ? `${altPrefix} ${selectedIndex + 1}` : ''}
                isPixelArt={isPixelArt}
                onPrev={hasImages && images.length > 1 ? handlePrev : undefined}
                onNext={hasImages && images.length > 1 ? handleNext : undefined}
            />
        </div>
    );
}
