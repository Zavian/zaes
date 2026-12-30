import { Project } from '../types';

export const projects: Project[] = [
  {
    id: "scriptorium",
    title: "Scriptorium",
    seoTitle: "Scriptorium: battlemaps in 3D",
    subtitle: "A Windows app that turns flat battlemaps into 3D maps, dioramas and handouts",
    period: "2026 to present",
    technologies: ["Rust", "Tauri", "JavaScript", "Tabletop Simulator"],
    summary: "A free Windows app for game masters. Raise flat battlemaps into 3D, cut them into dioramas and make handouts, ready for Tabletop Simulator.",
    software: { type: "SoftwareApplication", os: "Windows 10, Windows 11" },
    intro: ["It takes an idea, or a flat battlemap, and turns it into something you can put on the table. One file, nothing to install, and your work stays on your PC."],
    links: [
      { label: "Download for Windows", url: "https://github.com/Zavian/scriptorium-app/releases/latest" },
      { label: "See the code", url: "https://github.com/Zavian/scriptorium-app" }
    ],
    images: [
      { src: "/images/scriptorium-terrain.webp", alt: "A castle raised out of a flat battlemap, with battlements, roofs and stone walls", width: 1400, height: 788, small: true, caption: "A flat map of mine, raised into a castle." },
      { src: "/images/scriptorium-diorama.webp", alt: "Layers of a battlemap stacked up in 3D", width: 1200, height: 675, small: true, caption: "The same map as a stack of layers." },
      { src: "/images/scriptorium-handouts.webp", alt: "A burnt wanted poster and a folded letter with a cup ring on it", width: 1200, height: 675, small: true, caption: "A wanted poster and a letter, both well used." }
    ],
    sections: [
      {
        title: "Three tools in one app",
        items: [
          { title: "Terrain", text: "Draw round a wall and pull it up. Ramps, stairs, roofs and battlements are one click, and brushes take care of hills and cliffs." },
          { title: "Diorama", text: "Click an area of the map and it finds the edges for you. Stack the layers at different heights and check them in 3D before you export." },
          { title: "Handouts", text: "Letters, notices and wanted posters, with folds, stains and burns. It remembers how a character writes, so their next letter matches the last one." }
        ]
      },
      {
        title: "Straight onto the table",
        paragraphs: [
          "Send to TTS puts a map, diorama or handout into the Tabletop Simulator game that's open on your PC. Send it again and it's replaced where it lies. Minis stand upright on slopes too."
        ]
      },
      {
        title: "How it's put together",
        paragraphs: [
          "The core is written in Rust and handles fonts, saving, exporting and talking to the game. The screens are plain JavaScript modules, with no framework and no build step. The tests drive the real screens in Chrome.",
          "Only uploading and getting extra fonts need the internet. Everything else works offline."
        ]
      }
    ]
  },
  {
    id: "aclorth",
    title: "One world, three campaigns",
    seoTitle: "My D&D world since 2018",
    subtitle: "A tabletop setting I've been writing and running every week since 2018",
    period: "2018 to present",
    technologies: ["Obsidian", "Markdown", "Worldbuilding", "Cartography"],
    summary: "A fantasy world I've written and run every week since 2018, across three campaigns and more than a million words of linked notes.",
    intro: ["The world is built around consequences. Players have toppled dynasties, found forgotten technology and changed the map, and all of it stays."],
    links: [{ label: "Explore Astravia", url: "https://dnd.zaes.dev/" }],
    images: [
      { src: "/images/astravia-map.webp", alt: "Map of Astravia, with coloured kingdoms on a hex grid", width: 1400, height: 962, small: true, caption: "Astravia, where the current campaign takes place." }
    ],
    sections: [
      {
        title: "The campaigns",
        items: [
          { title: "Lament of the Damned, 2018 to 2020", text: "Regional power struggles and ancient arcane seals. This is where the history and the rules of magic were set." },
          { title: "The Dragon Ajax & The Fallen, 2021 to 2023", text: "The dragon Ajax killed the realm's first adventuring party. A new one had to find the allies to bring him down." },
          { title: "A Vow of Silk and Steel, playing now", text: "Set in Astravia, a continent sealed off from the rest of the world by a magic nobody can explain." }
        ]
      },
      {
        title: "Who wants what in Astravia",
        items: [
          { title: "The Crown", text: "Tries to hold the provinces together while the noble houses plot against it." },
          { title: "The Sacred Flame", text: "Preaches salvation to the faithful, and hunts down the last elven bloodlines." },
          { title: "The Academy", text: "Mages in secluded towers, sending expeditions into dangerous ruins to bring back relics." }
        ]
      },
      {
        title: "Keeping a million words straight",
        paragraphs: [
          "The notes live in Obsidian: more than 3,500 linked files for characters, factions, places and events. Each one says who it belongs to, where it is and when it matters, so I can find things in the middle of a session.",
          "A decision from 2018 can still decide how a character greets the players today. That only works if I wrote it down properly."
        ]
      }
    ]
  },
  {
    id: "tabletop-toolset",
    title: "Tabletop Simulator toolset",
    seoTitle: "Tabletop Simulator scripts in Lua",
    subtitle: "Lua scripts that handle the rules, so the table can play",
    period: "2019 to present",
    technologies: ["Lua", "XML", "Tabletop Simulator API"],
    summary: "Lua and XML scripts that handle turn order, conditions and combat in Tabletop Simulator. In use since 2019, and being rewritten as version 2.0.",
    intro: ["Tabletop Simulator gives you physics and a 3D table, but it doesn't know the rules of your game. In 2019 I started writing scripts that do, and we've been playing with them since."],
    links: [
      { label: "See the 2.0 code", url: "https://github.com/Zavian/Tabletop-Simulator-Scripts-2.0" },
      { label: "Browse version 1", url: "https://github.com/Zavian/Tabletop-Simulator-Scripts" }
    ],
    images: [],
    sections: [
      {
        title: "What it does",
        paragraphs: [
          "It began with dice and modifiers for Dungeons & Dragons. Now it keeps track of conditions, turn order and combat, with its own buttons and panels on the table."
        ]
      },
      {
        title: "Why I'm rewriting it",
        paragraphs: [
          "The first version was made for D&D. Version 2.0 separates the rules from the interface, so another game, like Daggerheart, can plug in without rebuilding everything.",
          "The parts talk to each other through events. A script announces that something happened, and whoever is interested picks it up:"
        ],
        code: `-- shortened from src/core/events.lua

function Events.subscribe(eventName, func)
    Global.call("event_subscribe", {
        eventName = eventName,
        guid = self.getGUID(),
        functionName = func
    })
end

function Events.broadcast(eventName, ...)
    Global.call("event_broadcast", {
        eventName = eventName,
        args = {...}
    })
end`
      },
      {
        title: "The tricky parts",
        items: [
          { title: "Everyone clicks at once", text: "Several players can change the same object at the same moment, and the game has to agree on what happened." },
          { title: "Keeping it smooth", text: "Scripts share the game with a full 3D physics scene, so anything that runs constantly has to be light." }
        ]
      }
    ]
  },
  {
    id: "rpg-card-creator",
    title: "RPG Card Creator",
    seoTitle: "RPG Card Creator, free online",
    subtitle: "A free browser tool for making tabletop cards",
    period: "2019 to present",
    technologies: ["JavaScript", "HTML", "CSS"],
    summary: "A free browser tool for designing item, spell and character cards, to print or to use in Tabletop Simulator. Based on crobi's rpg-cards.",
    software: { type: "WebApplication", os: "Any" },
    intro: ["Handing a player a card for the sword they just found beats telling them to write it down. This tool makes those cards."],
    links: [
      { label: "Make a card", url: "https://tools.zaes.dev/generator" },
      { label: "Open the original version", url: "https://zavian.github.io/generator/generate.html" },
      { label: "See the original code", url: "https://github.com/Zavian/zavian.github.io" }
    ],
    images: [],
    sections: [
      {
        title: "What you can do with it",
        list: [
          "Design the front and back of a card, with your own icons, colours and sizes",
          "Format the text with simple tags",
          "Save a deck to a file and load it again later",
          "Download the cards as images, or upload them for Tabletop Simulator"
        ]
      },
      {
        title: "Where it comes from",
        paragraphs: [
          "It started in 2019 as an adaptation of crobi's rpg-cards, because I wanted to use the cards online and not only on paper. The icons are from game-icons.net.",
          "I still use it for my own campaign."
        ]
      }
    ]
  }
];
