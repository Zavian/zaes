import { Feature, SideItem } from '../types';

export const otherIntro =
  "I started coding because of games, and I never really stopped. This half of the page is as much me as the first one.";

export const features: Feature[] = [
  {
    title: "I've been running the same D&D world since 2018",
    paragraphs: [
      "Three campaigns, a session every week, and more than a million words of notes. What players did in the first campaign still has consequences in the third.",
      "Right now we're playing A Vow of Silk and Steel, set in Astravia: a continent sealed off by mist, caught between a crown, a church and an academy of mages.",
      "Being a game master means preparing a lot, then letting go of the plan when the players have a better idea."
    ],
    image: { src: "/images/astravia-map.webp", alt: "Map of Astravia, with coloured kingdoms on a hex grid", width: 1400, height: 962, small: true },
    links: [
      { label: "About the campaigns", url: "/projects/aclorth" },
      { label: "Explore Astravia", url: "https://dnd.zaes.dev/" }
    ]
  },
  {
    title: "Scriptorium, my app for game masters",
    paragraphs: [
      "You give it a flat battlemap and pull it up into 3D, with walls, roofs, stairs and hills. It also cuts maps into layered dioramas, and makes letters and wanted posters on burnt, folded, coffee-stained paper.",
      "One click puts the result on the table in Tabletop Simulator. It's a Windows app that works offline, built with Rust, Tauri and plain JavaScript. The first version came out in December 2026."
    ],
    image: { src: "/images/scriptorium-terrain.webp", alt: "Scriptorium showing a castle raised in 3D out of a flat battlemap", width: 1400, height: 788, small: true },
    links: [
      { label: "More about Scriptorium", url: "/projects/scriptorium" },
      { label: "See it on GitHub", url: "https://github.com/Zavian/scriptorium-app" }
    ]
  }
];

export const sideItems: SideItem[] = [
  {
    title: "RPG Card Creator",
    text: "A free browser tool for designing cards to print or use in online games. Based on crobi's open source generator, and in development since 2019.",
    links: [
      { label: "About the tool", url: "/projects/rpg-card-creator" },
      { label: "Make a card", url: "https://tools.zaes.dev/generator" }
    ]
  },
  {
    title: "Tabletop Simulator toolset",
    text: "Lua scripts that keep a multiplayer game in sync: turn order, conditions, combat. I'm rewriting it as version 2.0, so it can support more than one rule system.",
    links: [
      { label: "About the scripts", url: "/projects/tabletop-toolset" },
      { label: "See the 2.0 code", url: "https://github.com/Zavian/Tabletop-Simulator-Scripts-2.0" }
    ]
  },
  {
    title: "Leading a raid team",
    text: "I've led 25 people through the hardest fights in World of Warcraft since 2022: planning, live calls, and going through the data afterwards. I also automated our recruitment, from application form to finished summary."
  }
];

export const timeline = [
  { year: "2014", text: "Dota 2 mods in Lua" },
  { year: "2016", text: "World of Warcraft addons" },
  { year: "2019", text: "Tools for my own D&D table" },
  { year: "2026", text: "A desktop app for everyone else's" }
];
