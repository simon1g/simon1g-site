import React from 'react';
import { useTranslation } from 'react-i18next';
import Gallery from './Gallery';

export default function PixelArt() {
    const { t } = useTranslation();

    return (
        <Gallery
            category="pixelart"
            title={t('nav.pixelArt')}
            gridClass="pixel-grid"
            itemClass="pixel-item"
            imgClass="pixel-img"
            itemLabelPrefix="pixel art"
            altPrefix="Pixel Art"
            isPixelArt={true}
        />
    );
}
