import { createGalleryImages } from '../../utils/galleryImages';

const imports = import.meta.glob('../../assets/astropics/*.{png,jpg,jpeg,gif,webp,PNG,JPG,JPEG,GIF,WEBP}', {
    import: 'default',
    eager: true,
});

export default createGalleryImages(imports);