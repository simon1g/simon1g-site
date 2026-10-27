import { jsx } from "react/jsx-runtime";
import { useState, useRef, useEffect } from "react";
const ROOT_MARGIN = "600px";
const THRESHOLD = 0.01;
function LazyImage({
  src,
  alt,
  className,
  decoding = "async",
  loading,
  // Allow override but use smart default
  fetchPriority,
  sizes,
  srcSet,
  ...props
}) {
  const [inView, setInView] = useState(fetchPriority === "high");
  const [hasLoaded, setHasLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const wrapperRef = useRef(null);
  const imgRef = useRef(null);
  if (fetchPriority === "high" && !inView) {
    setInView(true);
  }
  const effectiveLoading = loading || (fetchPriority === "high" ? "eager" : "lazy");
  useEffect(() => {
    if (fetchPriority === "high") return;
    const el = wrapperRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: ROOT_MARGIN, threshold: THRESHOLD }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [fetchPriority]);
  if (!inView) {
    return /* @__PURE__ */ jsx(
      "div",
      {
        ref: wrapperRef,
        className,
        style: {
          width: "100%",
          height: "100%",
          minHeight: 1,
          background: "var(--card-bg)"
        },
        "aria-hidden": "true"
      }
    );
  }
  return /* @__PURE__ */ jsx(
    "img",
    {
      ref: imgRef,
      src,
      alt,
      className,
      loading: effectiveLoading,
      decoding,
      fetchpriority: fetchPriority,
      sizes,
      srcSet,
      onLoad: () => setHasLoaded(true),
      onError: () => {
        setHasError(true);
        setHasLoaded(true);
      },
      style: {
        opacity: hasLoaded || fetchPriority === "high" ? 1 : 0,
        transition: fetchPriority === "high" ? "none" : "opacity 0.3s ease-out",
        background: hasError || fetchPriority === "high" && !hasLoaded ? "transparent" : hasLoaded ? "transparent" : "var(--card-bg)",
        ...props.style
      },
      ...props
    }
  );
}
export {
  LazyImage as L
};
