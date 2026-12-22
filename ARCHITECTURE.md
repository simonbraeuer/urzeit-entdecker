# Application Architecture

## Project Structure

```
src/app/
├── app.ts                    # Main component: map, POI selection, game management
├── minigames/               # Canvas-based minigame implementations
│   ├── canvas-minigame-base.ts                    # Base class for all minigames
│   ├── keyboard-controlled-minigame-base.ts       # Base class for button-controlled games
│   ├── [28 game implementations]                  # Individual game files
│   └── ...
├── services/
│   ├── minigames/
│   │   ├── minigame.interface.ts   # IMinigame interface
│   │   └── minigame-manager.service.ts
│   ├── progress.service.ts         # Score & progress tracking
│   └── ...
├── pois/                    # POI data and definitions
├── models/                  # Data models
└── utils/                   # Utility functions
```

## Core Concepts

### Map & Navigation
- **Leaflet Map**: OpenTopoMap tiles with EPSG:3857 Urzeit-Karte fallback
- **Player Position**: GPS or click-based movement
- **Encounter Radius**: 180m zone around player triggers game availability
- **Query Parameters**: `?poi=ID&play=true` for direct game launch

### Minigames

All 28 minigames are Canvas-based, 100% mouse-playable, with optional on-screen controls.

#### Base Classes

**`CanvasMinigameBase`** - Games where click position matters (default, used by all 28 current games)
- Implements: `render()`, `handleClick(x, y)`
- Used by: Asteroids, Frogger, Breakout, Tetris, Snake, etc.

**`KeyboardControlledMinigameBase`** - Games needing directional/action controls (for future games)
- Provides: On-screen game controller-style buttons
- Auto-detects layout (D-Pad / ABXY / Linear) from button IDs
- All buttons positioned and styled automatically

#### Mouse-Only Design

- **No keyboard input required** - all interaction through mouse clicks
- **Touch-friendly** - works on tablets and mobile devices
- **Controller-like UI** - buttons styled as game controller when needed
- **Reusable** - single implementation for all control types

#### Control Panel Layouts

Automatically selected based on button IDs:

| Layout | Button IDs | Appearance | Use Case |
|--------|-----------|-----------|----------|
| **D-Pad** | up, down, left, right | Cross pattern (circular) | Directional movement |
| **ABXY** | a, b, x, y | Diamond pattern (circular) | Action buttons |
| **Linear** | Any other | Row of rectangles | Mixed/custom controls |

#### Implementing Keyboard-Controlled Games

Extend `KeyboardControlledMinigameBase` and implement:

```typescript
export class MyGame extends KeyboardControlledMinigameBase {
  readonly id = 'my-game';
  readonly type = 'my-game' as const;

  // Define your control buttons - position is auto-calculated
  protected defineControlButtons(): ControlButton[] {
    return [
      { id: 'up', label: '▲', isPressed: false },
      { id: 'down', label: '▼', isPressed: false },
      { id: 'left', label: '◀', isPressed: false },
      { id: 'right', label: '▶', isPressed: false }
    ];
  }

  // Handle clicks in game area (optional)
  protected handleGameClick(x: number, y: number): void {
    // Can be empty if not needed
  }

  render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    // Check button states
    if (this.getButtonState('up')) { /* move up */ }
    if (this.getButtonState('down')) { /* move down */ }
    if (this.getButtonState('left')) { /* move left */ }
    if (this.getButtonState('right')) { /* move right */ }

    // ... game rendering ...

    // Always call at END to render D-Pad automatically
    this.drawControlPanel(ctx, width, height);
  }
}
```

**KeyboardControlledMinigameBase API:**

- `defineControlButtons(): ControlButton[]` - Define your buttons (called once)
- `getButtonState(buttonId: string): boolean` - Check if button is pressed
- `getButtonPressDuration(buttonId: string): number` - How long button held (ms)
- `drawControlPanel(ctx, width, height): void` - Render control panel (call at END of render)
- `releaseButton(buttonId: string): void` - Manually release a button
- `releaseAllButtons(): void` - Release all buttons

**Configuration:**
```typescript
constructor() {
  super({
    name: 'My Game',
    showOnScreenButtons: true,     // Default: true
    buttonPanelHeight: 100         // Default: 100px
  });
}
```

**Control Panel Styling:**
- Located at bottom of canvas
- Semi-transparent dark background with golden border
- Circular buttons for D-Pad/ABXY, rectangular for linear
- Shadow effects, red when pressed
- Height: 100px (configurable)

### Game Flow
1. User navigates map to POI (GPS or click)
2. POI enters 180m encounter radius
3. "Begegnung starten" button becomes active
4. Click button → Game loads and renders in full-screen canvas overlay
5. Play game → Score tracked, high scores saved to localStorage
6. Close game → Return to map, progress recorded

### Score & Progress
- **High Scores**: Stored per-game in `localStorage` (key: `{gameId}-highscore`)
- **Progress**: POI discoveries tracked in progress service
- **Certificate**: Printable certificate after finding all POIs

## Technology Stack
- **Angular 21**: Component framework
- **Canvas API**: 2D graphics for games
- **Leaflet**: Interactive maps
- **TypeScript**: Type-safe development
- **Playwright**: E2E testing

## Build & Deployment
- **Build**: `npm run build` → `dist/urzeit-entdecker`
- **Dev**: `npm start` → Angular dev server
- **E2E Tests**: `npm run e2e` → 94 tests covering all games & features
- **Deploy**: Static files to GitHub Pages

## Key Files Reference
- **Game Logic**: `src/app/minigames/*-game.ts`
- **Game Base**: `src/app/minigames/canvas-minigame-base.ts`
- **Control UI**: `src/app/minigames/keyboard-controlled-minigame-base.ts`
- **Main App**: `src/app/app.ts`
- **Services**: `src/app/services/`
- **POI Data**: `src/app/pois/`

## Documentation
- [Minigames Directory](minigames.md) - POI to game mapping with links
