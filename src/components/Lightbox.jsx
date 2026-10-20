import React, { useEffect, useRef, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import '../styles/modal.css';

export default function Lightbox({
    isOpen,
    onClose,
    imageSrc,
    altText,
    isPixelArt,
    onPrev,
    onNext
}) {
    const modalRef = useRef(null);

    const handleKeyDown = useCallback((e) => {
        if (e.key === 'Escape') {
            onClose();
        } else if (e.key === 'ArrowLeft' && onPrev) {
            onPrev();
        } else if (e.key === 'ArrowRight' && onNext) {
            onNext();
        }
    }, [onClose, onPrev, onNext]);

    useEffect(() => {
        if (isOpen) {
            document.addEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'hidden';
        }

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [isOpen, handleKeyDown]);

    const handleBackdropClick = (e) => {
        if (modalRef.current && !modalRef.current.contains(e.target)) {
            onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={handleBackdropClick} aria-modal="true" role="dialog">
            <button className="modal-close" onClick={onClose} aria-label="Close image">
                <X size={32} />
            </button>

            {onPrev && (
                <button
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
