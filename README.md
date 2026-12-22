# Urzeit-Entdecker: Nußdorf ob der Traisen (Angular)

Interaktive Pokémon-GO-ähnliche Entdecker-App mit Leaflet-Karte (OpenTopoMap + EPSG:3857 Urzeit-Karte Fallback),
180 m Begegnungsradar, GPS- & Klick-Gehen, 20 Fundstellen entlang öffentlicher Wege, Canvas-Minispiel, Museum und Urkunde.

## Quick Start

```bash
npm install
npm start
```

Open http://localhost:4200 and discover POIs or use query parameters:
- `?poi=1` - Start at POI #1
- `?poi=1&play=true` - Start at POI #1 and auto-launch the minigame

## Documentation

- [Architecture](ARCHITECTURE.md) - Application structure, game systems, minigame design
- [Minigames Directory](minigames.md) - POI mapping with direct play links

## Features

- **20 Historical POIs** - Discover artifacts along public trails
- **28 Minigames** - 100% mouse/touch playable with controller-style UI
- **Score Tracking** - High scores saved per game
- **Progress Certificate** - Printable achievement after discovering all POIs
- **GPS & Manual Navigation** - Choose your navigation style
- **E2E Tested** - 94 automated tests ensuring quality

## Development

```bash
npm start              # Dev server on :4200
npm run build          # Production build
npm run e2e            # Run E2E tests
npm run e2e:ui         # Run tests with UI
npm run e2e:report     # Show test report
```
