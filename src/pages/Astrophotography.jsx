import React from 'react';
import { useTranslation } from 'react-i18next';
import Gallery from '../components/ui/Gallery';
import images from '../data/galleries/astropics';

const SIZES = '(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw';

export default function Astrophotography() {
    const { t } = useTranslation();

    return (
        <Gallery
            images={images}
            title={t('nav.astrophotography')}
            gridClass="astro-grid"
            itemClass="astro-item"
            imgClass="astro-img"
            itemLabelPrefix="astrophoto"
            altPrefix="Astrophoto"
            isPixelArt={false}
            sizes={SIZES}
        />
    );
}
