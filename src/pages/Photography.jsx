import React from 'react';
import { useTranslation } from 'react-i18next';
import Gallery from '../components/ui/Gallery';
import images from '../data/galleries/pics';

const SIZES = '(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw';

export default function Photography() {
    const { t } = useTranslation();

    return (
        <Gallery
            images={images}
            title={t('nav.photography')}
            gridClass="photo-grid"
            itemClass="photo-item"
            imgClass="photo-img"
            itemLabelPrefix="photo"
            altPrefix="Photo"
            isPixelArt={false}
            sizes={SIZES}
        />
    );
}
