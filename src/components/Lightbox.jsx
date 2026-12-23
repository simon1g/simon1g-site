import React, { useEffect, useRef, useCallback, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const SWIPE_THRESHOLD_PX = 50;

export default function Lightbox({
    isOpen,
    onClose,
    imageSrc,
    altText,
    isPixelArt,
    onPrev,
    onNext
}) {
    const [isClosing, setIsClosing] = useState(false);
    const [closingImage, setClosingImage] = useState({ src: imageSrc, altText });
    const overlayRef = useRef(null);
    const modalRef = useRef(null);
    const closeButtonRef = useRef(null);
    const previousFocusRef = useRef(null);
    const touchStartXRef = useRef(null);

    const handleClose = useCallback(() => {
        setClosingImage({ src: imageSrc, altText });
        setIsClosing(true);
        onClose();
    }, [imageSrc, altText, onClose]);

    const handleKeyDown = useCallback((e) => {
        if (e.key === 'Escape') {
            handleClose();
        } else if (e.key === 'ArrowLeft' && onPrev) {
            onPrev();
        } else if (e.key === 'ArrowRight' && onNext) {
            onNext();
        } else if (e.key === 'Tab' && overlayRef.current) {
            const focusables = overlayRef.current.querySelectorAll(
                'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
            );
            if (focusables.length === 0) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];

            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    }, [handleClose, onPrev, onNext]);

    useEffect(() => {
        if (!isOpen) return;

        previousFocusRef.current = document.activeElement;
        closeButtonRef.current?.focus();
        document.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
            previousFocusRef.current?.focus?.();
        };
    }, [isOpen, handleKeyDown]);

    const handleBackdropClick = (e) => {
        if (modalRef.current && !modalRef.current.contains(e.target)) {
            handleClose();
        }
    };

    const handleTouchStart = (e) => {
        if (e.touches.length === 1) {
            touchStartXRef.current = e.touches[0].clientX;
        }
    };

    const handleTouchEnd = (e) => {
        if (touchStartXRef.current === null || e.changedTouches.length === 0) return;
        const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
        touchStartXRef.current = null;

        if (Math.abs(deltaX) < SWIPE_THRESHOLD_PX) return;
        if (deltaX > 0 && onPrev) {
            onPrev();
        } else if (deltaX < 0 && onNext) {
            onNext();
        }
    };

    if (!isOpen && !isClosing) return null;

    const handleAnimationEnd = (event) => {
        if (isClosing && event.target === overlayRef.current && event.animationName === 'fadeOut') {
            setIsClosing(false);
        }
    };
    const displayedImage = isOpen ? { src: imageSrc, altText } : closingImage;

    return (
        <div
            ref={overlayRef}
            className={`modal-overlay${isClosing && !isOpen ? ' is-closing' : ''}`}
            onClick={handleBackdropClick}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onAnimationEnd={handleAnimationEnd}
            aria-modal="true"
            role="dialog"
            aria-label={displayedImage.altText || 'Image preview'}
            aria-hidden={isClosing && !isOpen}
        >
            <button
                ref={closeButtonRef}
                type="button"
                className="modal-close"
                onClick={handleClose}
                aria-label="Close image"
            >
                <X size={32} />
            </button>

            {onPrev && (
                <button
                    type="button"
                    className="modal-nav-btn modal-prev"
                    onClick={(e) => {
                        e.stopPropagation();
                        onPrev();
                    }}
                    aria-label="Previous image"
                >
                    <ChevronLeft size={36} />
                </button>
            )}

            <div className={`modal-content${isClosing && !isOpen ? ' is-closing' : ''}`} ref={modalRef}>
                <img
                    src={displayedImage.src}
                    alt={displayedImage.altText || 'Expanded view'}
                    className={`modal-image ${isPixelArt ? 'pixelated' : ''}`}
                />
            </div>

            {onNext && (
                <button
                    type="button"
                    className="modal-nav-btn modal-next"
                    onClick={(e) => {
                        e.stopPropagation();
                        onNext();
                    }}
                    aria-label="Next image"
                >
                    <ChevronRight size={36} />
                </button>
            )}
        </div>
    );
}
