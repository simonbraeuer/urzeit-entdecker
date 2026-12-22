# Minigames Directory

This document maps each POI location to its corresponding minigame implementation.

| Icon | POI # | Location Name | Minigame | File |
|------|-------|---------------|----------|------|
| 🏛️ | 1 | Urzeitmuseum Nussdorf-Traisental | Collect Game | [collect-game.ts](src/app/minigames/collect-game.ts) |
| 🦣 | 2 | Mammut-Stoßzahn am Bachweg | Collect Game | [collect-game.ts](src/app/minigames/collect-game.ts) |
| 💀 | 3 | Löss-Schädel von Franzhausen | Centipede Game | [centipede-game.ts](src/app/minigames/centipede-game.ts) |
| 🪓 | 4 | Bronzebeil am Weinbergweg | Donkey Kong Game | [donkeykong-game.ts](src/app/minigames/donkeykong-game.ts) |
| 🏺 | 5 | Keramikgefäß Reichersdorf | Tetris Game | [tetris-game.ts](src/app/minigames/tetris-game.ts) |
| 🗡️ | 6 | Feuersteinklinge am Steig | Space Invaders Game | [spaceinvaders-game.ts](src/app/minigames/spaceinvaders-game.ts) |
| 📿 | 7 | Bernsteinkette vom Pfad | Breakout Game | [breakout-game.ts](src/app/minigames/breakout-game.ts) |
| 🪙 | 8 | Römische Münze am Feldweg | Defender Game | [defender-game.ts](src/app/minigames/defender-game.ts) |
| 🧷 | 9 | Hallstatt-Fibula am Hang | Joust Game | [joust-game.ts](src/app/minigames/joust-game.ts) |
| 🦴 | 10 | Knochennadel am Uferweg | Frogger Game | [frogger-game.ts](src/app/minigames/frogger-game.ts) |
| 🌾 | 11 | Urzeit-Samen am Rain | Adventure Game | [adventure-game.ts](src/app/minigames/adventure-game.ts) |
| 🔨 | 12 | Lochbeil am Hohlweg | Dig Dug Game | [digdug-game.ts](src/app/minigames/digdug-game.ts) |
| 🌀 | 13 | Spinnwirtel in Oberndorf | Tempest Game | [tempest-game.ts](src/app/minigames/tempest-game.ts) |
| 🪨 | 14 | Schleifstein an der Furt | Boulder Dash Game | [boulderdash-game.ts](src/app/minigames/boulderdash-game.ts) |
| 🌙 | 15 | Bronze-Sichel am Pfad | Lunar Lander Game | [lunarlander-game.ts](src/app/minigames/lunarlander-game.ts) |
| 🧱 | 16 | Römerziegel am Straßenrand | Phoenix Game | [phoenix-game.ts](src/app/minigames/phoenix-game.ts) |
| 👑 | 17 | Goldspirale am Hügelweg | Asteroids Game | [asteroids-game.ts](src/app/minigames/asteroids-game.ts) |
| 🐚 | 18 | Muschel-Anhänger am Steg | Snake Game | [snake-game.ts](src/app/minigames/snake-game.ts) |
| 🔥 | 19 | Schmelztiegel am Hangweg | Galaga Game | [galaga-game.ts](src/app/minigames/galaga-game.ts) |
| 🗝️ | 20 | Schatzkammer-Siegel | Maze Game | [maze-game.ts](src/app/minigames/maze-game.ts) |

## Other Minigames

The following minigames are available in the codebase but are not currently assigned to any POI location:

| Minigame | File |
|----------|------|
| Archery Game | [archery-game.ts](src/app/minigames/archery-game.ts) |
| Avoid Game | [avoid-game.ts](src/app/minigames/avoid-game.ts) |
| Box Gun Game | [boxgun-game.ts](src/app/minigames/boxgun-game.ts) |
| Click Game | [click-game.ts](src/app/minigames/click-game.ts) |
| Dodge Game | [dodge-game.ts](src/app/minigames/dodge-game.ts) |
| Fire Well Game | [firewell-game.ts](src/app/minigames/firewell-game.ts) |
| Hunt Game | [hunt-game.ts](src/app/minigames/hunt-game.ts) |
| Splash Game | [splash-game.ts](src/app/minigames/splash-game.ts) |

## Base Class

All minigames extend the [`CanvasMinigameBase`](src/app/minigames/canvas-minigame-base.ts) class which provides common functionality for:
- Score tracking
- Combo system
- Particle effects
- HUD rendering
- Game state management
