import { jsx } from "react/jsx-runtime";
import { useState } from "react";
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
  const [hasLoaded, setHasLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const effectiveLoading = loading || (fetchPriority === "high" ? "eager" : "lazy");
  return /* @__PURE__ */ jsx(
    "img",
    {
      src,
      alt,
      className,
      loading: effectiveLoading,
      decoding,
      fetchPriority,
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
