import React, { useEffect, useRef, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import '../styles/modal.css';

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
    const overlayRef = useRef(null);
    const modalRef = useRef(null);
    const closeButtonRef = useRef(null);
    const previousFocusRef = useRef(null);
    const touchStartXRef = useRef(null);

    const handleKeyDown = useCallback((e) => {
        if (e.key === 'Escape') {
            onClose();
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
    }, [onClose, onPrev, onNext]);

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
            onClose();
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

    if (!isOpen) return null;

    return (
        <div
            ref={overlayRef}
            className="modal-overlay"
            onClick={handleBackdropClick}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            aria-modal="true"
            role="dialog"
            aria-label={altText || 'Image preview'}
        >
            <button
                ref={closeButtonRef}
                type="button"
                className="modal-close"
                onClick={onClose}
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

            <div className="modal-content" ref={modalRef}>
                <img
                    src={imageSrc}
                    alt={altText || 'Expanded view'}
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
