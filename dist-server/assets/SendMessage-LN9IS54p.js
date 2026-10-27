import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useTranslation } from "react-i18next";
function SendMessage() {
  const { t } = useTranslation();
  const [iframeError, setIframeError] = useState(false);
  return /* @__PURE__ */ jsx("div", { className: "container section", children: /* @__PURE__ */ jsxs("div", { className: "send-message-container", children: [
    /* @__PURE__ */ jsx("h2", { className: "section-title", children: t("sendMessage.title") }),
    /* @__PURE__ */ jsx("div", { className: "glass-card about-card intro", style: { marginBottom: "1.5rem", textAlign: "center" }, children: /* @__PURE__ */ jsx("p", { className: "about-card-text", children: t("sendMessage.description") }) }),
    !iframeError ? /* @__PURE__ */ jsx("div", { className: "ngl-embed-wrapper", children: /* @__PURE__ */ jsx(
      "iframe",
      {
        src: "https://ngl.link/simon_1g",
        title: "NGL anonymous messages",
        className: "ngl-iframe",
        loading: "lazy",
        onError: () => setIframeError(true)
      }
    ) }) : /* @__PURE__ */ jsxs("div", { className: "ngl-card", children: [
      /* @__PURE__ */ jsx("p", { className: "ngl-text", children: t("sendMessage.openPrompt") }),
      /* @__PURE__ */ jsx(
        "a",
        {
          href: "https://ngl.link/simon_1g",
          target: "_blank",
          rel: "noopener noreferrer",
          className: "ngl-button",
          children: t("sendMessage.openNgl")
        }
      )
    ] })
  ] }) });
}
export {
  SendMessage as default
};
