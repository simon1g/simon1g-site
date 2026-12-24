import React from 'react';
import { useTranslation } from 'react-i18next';
import Gallery from '../components/ui/Gallery';
import images from '../data/galleries/pixelart';

export default function PixelArt() {
    const { t } = useTranslation();

    return (
        <Gallery
            images={images}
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
