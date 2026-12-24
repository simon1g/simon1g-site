import React, { lazy, Suspense, useState, useEffect } from 'react';
import LazyImage from './LazyImage';

const Lightbox = lazy(() => import('./Lightbox'));

/**
 * Shared gallery page component for Pixel Art, Photography, and Astrophotography.
 */
export default function Gallery({
    images,
    title,
    gridClass,
    itemClass,
    imgClass,
    itemLabelPrefix,
    altPrefix,
    isPixelArt = false,
    sizes,
}) {
    const [selectedIndex, setSelectedIndex] = useState(null);
    const [hasOpenedLightbox, setHasOpenedLightbox] = useState(false);

    const openImage = (index) => {
        setSelectedIndex(index);
        setHasOpenedLightbox(true);
    };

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

    const hasImages = images.length > 0;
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
                        onClick={() => openImage(index)}
                        role="button"
                        tabIndex={0}
                        aria-label={`Open ${itemLabelPrefix} ${index + 1}`}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                openImage(index);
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

            {hasOpenedLightbox && (
                <Suspense fallback={null}>
                    <Lightbox
                        isOpen={selectedIndex !== null}
                        onClose={() => setSelectedIndex(null)}
                        imageSrc={currentImage?.src}
                        altText={selectedIndex !== null ? `${altPrefix} ${selectedIndex + 1}` : ''}
                        isPixelArt={isPixelArt}
                        onPrev={hasImages && images.length > 1 ? handlePrev : undefined}
                        onNext={hasImages && images.length > 1 ? handleNext : undefined}
                    />
                </Suspense>
            )}
        </div>
    );
}
