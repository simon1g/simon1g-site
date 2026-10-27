import { jsxs, jsx } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { u as useGallery, L as Lightbox } from "./Lightbox-B-ij-nJ_.js";
import { L as LazyImage } from "./LazyImage-CZSRFhXd.js";
import "lucide-react";
function PixelArt() {
  const { images, loading } = useGallery("pixelart");
  const [selectedIndex, setSelectedIndex] = useState(null);
  useEffect(() => {
    if (images.length > 0) {
      images.slice(0, 2).forEach((img) => {
        const link = document.createElement("link");
        link.rel = "preload";
        link.as = "image";
        link.href = img.src;
        link.type = "image/webp";
        document.head.appendChild(link);
      });
    }
  }, [images]);
  if (loading) {
    return /* @__PURE__ */ jsxs("div", { className: "container section", children: [
      /* @__PURE__ */ jsx("h2", { className: "section-title", children: "Pixel Art" }),
      /* @__PURE__ */ jsx("div", { className: "pixel-grid", children: [...Array(6)].map((_, i) => /* @__PURE__ */ jsx("div", { className: "pixel-item skeleton-card", style: { background: "var(--card-bg)" } }, i)) })
    ] });
  }
  const hasImages = images && images.length > 0;
  const currentImage = selectedIndex !== null && hasImages ? images[selectedIndex] : null;
  const handlePrev = () => {
    if (!hasImages) return;
    setSelectedIndex((prev) => prev > 0 ? prev - 1 : images.length - 1);
  };
  const handleNext = () => {
    if (!hasImages) return;
    setSelectedIndex((prev) => prev < images.length - 1 ? prev + 1 : 0);
  };
  return /* @__PURE__ */ jsxs("div", { className: "container section", children: [
    /* @__PURE__ */ jsx("h2", { className: "section-title", children: "Pixel Art" }),
    /* @__PURE__ */ jsx("div", { className: "pixel-grid", children: images.map((img, index) => /* @__PURE__ */ jsx(
      "div",
      {
        className: "pixel-item",
        onClick: () => setSelectedIndex(index),
        role: "button",
        tabIndex: 0,
        "aria-label": `Open pixel art ${index + 1}`,
        onKeyDown: (e) => e.key === "Enter" && setSelectedIndex(index),
        children: /* @__PURE__ */ jsx(
          LazyImage,
          {
            src: img.src,
            srcSet: img.srcSet,
            alt: `Pixel Art ${index + 1}`,
            className: "pixel-img",
            fetchPriority: index < 2 ? "high" : void 0,
            loading: index < 2 ? "eager" : "lazy"
          }
        )
      },
      img.src
    )) }),
    /* @__PURE__ */ jsx(
      Lightbox,
      {
        isOpen: selectedIndex !== null,
        onClose: () => setSelectedIndex(null),
        imageSrc: currentImage?.src,
        altText: selectedIndex !== null ? `Pixel Art ${selectedIndex + 1}` : "",
        isPixelArt: true,
        onPrev: hasImages && images.length > 1 ? handlePrev : void 0,
        onNext: hasImages && images.length > 1 ? handleNext : void 0
      }
    )
  ] });
}
export {
  PixelArt as default
};
