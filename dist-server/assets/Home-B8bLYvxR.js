import { jsxs, jsx } from "react/jsx-runtime";
import "react";
import { Link } from "react-router-dom";
import { u as useSound } from "../entry-server.js";
import { useTranslation } from "react-i18next";
import "node:stream";
import "react-dom/server";
import "i18next";
import "i18next-browser-languagedetector";
import "react-dom";
import "lucide-react";
function Home() {
  const { playHover, playClick } = useSound();
  const { t } = useTranslation();
  return /* @__PURE__ */ jsxs("div", { className: "container section", style: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "80vh", textAlign: "center" }, children: [
    /* @__PURE__ */ jsxs("h1", { style: { fontSize: "3rem", fontWeight: "800", marginBottom: "1rem" }, children: [
      t("home.title"),
      " ",
      /* @__PURE__ */ jsx("span", { style: { color: "var(--accent-color)" }, children: "simon1g" })
    ] }),
    /* @__PURE__ */ jsx("p", { style: { fontSize: "1.3rem", color: "var(--text-secondary)", maxWidth: "600px", marginBottom: "2rem" }, children: t("home.description") }),
    /* @__PURE__ */ jsxs("div", { style: { display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }, children: [
      /* @__PURE__ */ jsx(Link, { to: "/pixelart", className: "home-btn", onMouseEnter: playHover, onClick: playClick, children: t("nav.pixelArt") }),
      /* @__PURE__ */ jsx(Link, { to: "/photography", className: "home-btn", onMouseEnter: playHover, onClick: playClick, children: t("nav.photography") }),
      /* @__PURE__ */ jsx(Link, { to: "/astropics", className: "home-btn", onMouseEnter: playHover, onClick: playClick, children: t("nav.astrophotography") }),
      /* @__PURE__ */ jsx(Link, { to: "/about", className: "home-btn", onMouseEnter: playHover, onClick: playClick, children: t("nav.about") }),
      /* @__PURE__ */ jsx(Link, { to: "/games", className: "home-btn", onMouseEnter: playHover, onClick: playClick, children: t("nav.games") }),
      /* @__PURE__ */ jsx(Link, { to: "/send-message", className: "home-btn", onMouseEnter: playHover, onClick: playClick, children: t("nav.sendMessage") })
    ] })
  ] });
}
export {
  Home as default
};
