import { jsxs, jsx } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { u as useSound } from "../entry-server.js";
import { useTranslation } from "react-i18next";
import { L as LazyImage } from "./LazyImage-CZSRFhXd.js";
import "node:stream";
import "react-dom/server";
import "react-router-dom";
import "i18next";
import "i18next-browser-languagedetector";
import "react-dom";
import "lucide-react";
function Games() {
  const { playHover, playClick } = useSound();
  const { t } = useTranslation();
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch("/data/games.json").then((res) => res.json()).then((data) => {
      setGames(data);
      setLoading(false);
    }).catch((err) => {
      console.error("Failed to load games", err);
      setLoading(false);
    });
  }, []);
  if (loading) {
    return /* @__PURE__ */ jsxs("div", { className: "container section", children: [
      /* @__PURE__ */ jsx("h2", { className: "section-title", children: t("games.title") }),
      /* @__PURE__ */ jsx("div", { className: "games-grid", children: [...Array(6)].map((_, i) => /* @__PURE__ */ jsx("div", { className: "game-card skeleton-card", style: { aspectRatio: "2/3", background: "var(--card-bg)" } }, i)) })
    ] });
  }
  return /* @__PURE__ */ jsxs("div", { className: "container section", children: [
    /* @__PURE__ */ jsx("h2", { className: "section-title", children: t("games.title") }),
    /* @__PURE__ */ jsx("div", { className: "games-grid", children: games.map((game) => /* @__PURE__ */ jsx(
      "a",
      {
        href: game.url,
        target: "_blank",
        rel: "noopener noreferrer",
        className: "game-card",
        "aria-label": `Open ${game.name} page`,
        title: game.name,
        onMouseEnter: playHover,
        onClick: playClick,
        children: /* @__PURE__ */ jsx(
          LazyImage,
          {
            src: game.icon,
            alt: game.name,
            className: "game-icon"
          }
        )
      },
      game.name
    )) })
  ] });
}
export {
  Games as default
};
