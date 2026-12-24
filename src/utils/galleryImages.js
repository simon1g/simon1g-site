export function createGalleryImages(importers) {
    const grouped = new Map();

    for (const [path, url] of Object.entries(importers)) {
        const fileName = path.split('/').pop();
        const match = fileName.match(/(.+)-(\d+w)\.webp$/);
        const baseName = match ? match[1] : fileName.replace(/\.[^/.]+$/, '');
        const image = grouped.get(baseName) || { variants: [] };

        if (match) {
            image.variants.push({ url, width: match[2] });
        } else {
            image.src = url;
            image.baseName = baseName;
        }
        grouped.set(baseName, image);
    }

    return [...grouped.values()]
        .filter((image) => image.src)
        .map((image) => {
            if (image.variants.length === 0) return image;

            const srcSet = image.variants
                .map((variant) => `${variant.url} ${variant.width}`)
                .join(', ');
            return { ...image, srcSet };
        })
        .sort((first, second) => first.baseName.localeCompare(second.baseName))
        .map((image) => ({ src: image.src, srcSet: image.srcSet }));
}