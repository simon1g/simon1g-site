import { jsxs, jsx } from "react/jsx-runtime";
import { u as useSound } from "../entry-server.js";
import { useTranslation } from "react-i18next";
import { L as LazyImage } from "./LazyImage-IbdSqkti.js";
import "react";
import "node:stream";
import "react-dom/server";
import "react-router-dom";
import "i18next";
import "i18next-browser-languagedetector";
import "react-dom";
import "lucide-react";
const games = [
  {
    name: "Minecraft",
    icon: "/games/Minecraft.png",
    url: "https://www.minecraft.net/"
  },
  {
    name: "Terraria",
    icon: "/games/Terraria.png",
    url: "https://store.steampowered.com/app/105600/Terraria/"
  },
  {
    name: "Starbound",
    icon: "/games/Starbound.png",
    url: "https://store.steampowered.com/app/211820/Starbound/"
  },
  {
    name: "Garry's Mod",
    icon: "/games/Garry's Mod.png",
    url: "https://store.steampowered.com/app/4000/Garrys_Mod/"
  },
  {
    name: "Foxhole",
    icon: "/games/Foxhole.png",
    url: "https://store.steampowered.com/app/505460/Foxhole/"
  },
  {
    name: "Generation Zero",
    icon: "/games/Generation Zero.png",
    url: "https://store.steampowered.com/app/704270/Generation_Zero/"
  },
  {
    name: "Project Zomboid",
    icon: "/games/Project Zomboid.png",
    url: "https://store.steampowered.com/app/108600/Project_Zomboid/"
  },
  {
    name: "No more room in hell",
    icon: "/games/No more room in hell.png",
    url: "https://store.steampowered.com/app/224260/No_More_Room_in_Hell/"
  },
  {
    name: "Sea of Thieves",
    icon: "/games/Sea of Thieves.png",
    url: "https://store.steampowered.com/app/1172620/Sea_of_Thieves_2024_Edition/"
  },
  {
    name: "My Summer Car",
    icon: "/games/My Summer Car.png",
    url: "https://store.steampowered.com/app/516750/My_Summer_Car/"
  },
  {
    name: "The Long Drive",
    icon: "/games/The Long Drive.jpg",
    url: "https://store.steampowered.com/app/1017180/The_Long_Drive/"
  },
  {
    name: "Counter-Strike 2",
    icon: "/games/Counter-Strike 2.png",
    url: "https://store.steampowered.com/app/730/CounterStrike_2/"
  },
  {
    name: "Half-Life 2",
    icon: "/games/Half-Life-2.png",
    url: "https://store.steampowered.com/app/220/HalfLife_2/"
  },
  {
    name: "Left 4 Dead 2",
    icon: "/games/Left 4 Dead 2.png",
    url: "https://store.steampowered.com/app/550/Left_4_Dead_2/"
  },
  {
    name: "Sniper Elite 4",
    icon: "/games/Sniper Elite 4.png",
    url: "https://store.steampowered.com/app/312660/Sniper_Elite_4/"
  },
  {
    name: "Sniper Elite 5",
    icon: "/games/Sniper Elite 5.png",
    url: "https://store.steampowered.com/app/1029690/Sniper_Elite_5/"
  },
  {
    name: "Deep Rock Galactic",
    icon: "/games/Deep Rock Galactic.png",
    url: "https://store.steampowered.com/app/548430/Deep_Rock_Galactic/"
  },
  {
    name: "HELLDIVERS 2",
    icon: "/games/HELLDIVERS 2.jpg",
    url: "https://store.steampowered.com/app/553850/HELLDIVERS_2/"
  },
  {
    name: "Barotrauma",
    icon: "/games/Barotrauma.png",
    url: "https://store.steampowered.com/app/602960/Barotrauma/"
  },
  {
    name: "Watch Dogs",
    icon: "/games/Watch dogs.png",
    url: "https://store.steampowered.com/app/243470/Watch_Dogs/"
  },
  {
    name: "Watch Dogs 2",
    icon: "/games/Watch dogs 2.png",
    url: "https://store.steampowered.com/app/447040/Watch_Dogs_2/"
  },
  {
    name: "Deadlock",
    icon: "/games/Deadlock.png",
    url: "https://store.steampowered.com/app/1422450/Deadlock/"
  },
  {
    name: "Slay the Spire",
    icon: "/games/Slay the Spire.png",
    url: "https://store.steampowered.com/app/646570/Slay_the_Spire/"
  },
  {
    name: "Slay the Spire 2",
    icon: "/games/Slay the spire 2.png",
    url: "https://store.steampowered.com/app/2868840/Slay_the_Spire_2"
  },
  {
    name: "The Binding of Isaac",
    icon: "/games/The Binding of Isaac.png",
    url: "https://store.steampowered.com/app/250900/The_Binding_of_Isaac_Rebirth/"
  },
  {
    name: "Enter the Gungeon",
    icon: "/games/Enter the Gungeon.png",
    url: "https://store.steampowered.com/app/311690/Enter_the_Gungeon/"
  },
  {
    name: "Heroes of Hammerwatch II",
    icon: "/games/Heroes of Hammerwatch II.jpg",
    url: "https://store.steampowered.com/app/619820/Heroes_of_Hammerwatch_II/"
  },
  {
    name: "WEBFISHING",
    icon: "/games/WEBFISHING.jpg",
    url: "https://store.steampowered.com/app/3146520/WEBFISHING/"
  },
  {
    name: "Nuclear Nightmare",
    icon: "/games/Nuclear Nightmare.jpg",
    url: "https://store.steampowered.com/app/2909110/Nuclear_Nightmare/"
  },
  {
    name: "PEAK",
    icon: "/games/PEAK.png",
    url: "https://store.steampowered.com/app/3527290/PEAK/"
  },
  {
    name: "Portal 2",
    icon: "/games/Portal 2.png",
    url: "https://store.steampowered.com/app/620/Portal_2/"
  },
  {
    name: "The Talos Principle",
    icon: "/games/The Talos Principle.png",
    url: "https://store.steampowered.com/app/257510/The_Talos_Principle/"
  },
  {
    name: "The Talos Principle 2",
    icon: "/games/The talos principle 2.jpg",
    url: "https://store.steampowered.com/app/835960/The_Talos_Principle_2/"
  },
  {
    name: "Baba Is You",
    icon: "/games/Baba Is You.png",
    url: "https://store.steampowered.com/app/736260/Baba_Is_You/"
  },
  {
    name: "Potion Craft",
    icon: "/games/Potion Craft.png",
    url: "https://store.steampowered.com/app/1210320/Potion_Craft_Alchemist_Simulator"
  },
  {
    name: "Sid Meier’s Civilization VI",
    icon: "/games/Sid Meier’s Civilization VI.jpg",
    url: "https://store.steampowered.com/app/289070/Sid_Meiers_Civilization_VI/"
  },
  {
    name: "Honkai: Star Rail",
    icon: "/games/Honkai Star Rail.png",
    url: "https://hsr.hoyoverse.com/"
  },
  {
    name: "The Legend of Zelda: Breath of the Wild",
    icon: "/games/The Legend of Zelda Breath of the Wild.png",
    url: "https://www.nintendo.com/en-gb/Games/Nintendo-Switch-games/The-Legend-of-Zelda-Breath-of-the-Wild-1173609.html"
  },
  {
    name: "The Legend of Zelda: Tears of the Kingdom",
    icon: "/games/The Legend of Zelda Tears of the Kingdom.png",
    url: "https://www.nintendo.com/en-gb/Games/Nintendo-Switch-games/The-Legend-of-Zelda-Tears-of-the-Kingdom-1576884.html"
  },
  {
    name: "The Legend of Zelda: The Wind Waker HD",
    icon: "/games/The Legend of Zelda The Wind Waker HD.png",
    url: "https://www.nintendo.com/en-gb/Games/Wii-U-games/The-Legend-of-Zelda-The-Wind-Waker-HD-765386.html"
  },
  {
    name: "The Legend of Zelda: Twilight Princess HD",
    icon: "/games/The Legend of Zelda Twilight Princess HD.png",
    url: "https://www.nintendo.com/en-gb/Games/Wii-U-games/The-Legend-of-Zelda-Twilight-Princess-HD-1082222.html"
  }
];
function Games() {
  const { playHover, playClick } = useSound();
  const { t } = useTranslation();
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
