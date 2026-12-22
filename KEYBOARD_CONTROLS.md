# Keyboard Controls Architecture

## Overview

All minigames in Urzeit-Entdecker are designed to be **100% playable with mouse only**. This ensures accessibility on all devices including touchscreens and tablets.

For games that require directional or action controls (normally handled by keyboard), we provide a reusable `KeyboardControlledMinigameBase` class that renders game controller-style on-screen buttons.

## Design Philosophy

- **Mouse-First**: All interaction is through mouse clicks
- **Touch-Friendly**: Mobile/tablet compatible by design
- **Controller-Like UI**: Buttons are styled like a game controller when appropriate
- **Reusable**: Single implementation works for all games needing controls

## Implementation

### Two Base Classes

#### 1. `CanvasMinigameBase` (Mouse Click-Based)
For games where click position matters (e.g., shooting, aiming):

```typescript
export class MyClickGame extends CanvasMinigameBase {
  readonly id = 'my-game';
  readonly type = 'click' as const;
  
  render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    // Game rendering logic
  }
  
  handleClick(x: number, y: number): void {
    // x, y are the click coordinates - use them directly
  }
}
```

**Used by**: Asteroids, Breakout, Frogger, Tempest, Maze, etc.

#### 2. `KeyboardControlledMinigameBase` (Button-Based)
For games that need directional/action controls:

```typescript
export class MyControlledGame extends KeyboardControlledMinigameBase {
  readonly id = 'my-game';
  readonly type = 'controlled' as const;
  
  protected defineControlButtons(): ControlButton[] {
    return [
      { id: 'up', label: '▲', isPressed: false },
      { id: 'down', label: '▼', isPressed: false },
      { id: 'left', label: '◀', isPressed: false },
      { id: 'right', label: '▶', isPressed: false }
    ];
  }
  
  protected handleGameClick(x: number, y: number): void {
    // Handle clicks in the game area (not on buttons)
  }
  
  render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    // Check button states
    if (this.getButtonState('up')) { /* move up */ }
    if (this.getButtonState('down')) { /* move down */ }
    if (this.getButtonState('left')) { /* move left */ }
    if (this.getButtonState('right')) { /* move right */ }
    
    // Always call this at the end to render the control panel
    this.drawControlPanel(ctx, width, height);
  }
}
```

## Control Panel Layouts

The control panel automatically detects the layout based on button IDs:

### D-Pad Layout (Cross Pattern)
Triggered by buttons with ids: `up`, `down`, `left`, `right`

```
        ▲
       ◀ ▶
        ▼
```

Rendered as circular buttons arranged in a cross pattern.

### ABXY Layout (Diamond Pattern)
Triggered by buttons with ids: `a`, `b`, `x`, `y`

```
        Y
       X B
        A
```

Rendered as circular buttons arranged in a diamond pattern (XBOX controller style).

### Linear Layout
Any other combination of buttons.

```
[ Button 1 ] [ Button 2 ] [ Button 3 ]
```

Rendered as rectangular buttons in a row.

## Styling

### Control Panel
- Located at bottom of canvas (above HUD area)
- Semi-transparent dark background with golden border
- Label indicates layout type ("D-Pad", "Controls", etc.)
- Height: 100px (customizable via `buttonPanelHeight` config)

### Buttons

#### Circular (D-Pad/ABXY)
- Size: 40x40px
- Color: Dark gray (unpressed), Red (pressed)
- Border: Golden, with shadow effect
- Pressed state: Reduced shadow depth for 3D effect

#### Rectangular (Linear)
- Responsive width based on button count
- Same color and styling as circular buttons
- Maintains minimum/maximum sizes for usability

## Usage Example: Snake Game with D-Pad

```typescript
export class SnakeGame extends KeyboardControlledMinigameBase {
  readonly id = 'snake';
  readonly type = 'snake' as const;
  private direction = { x: 1, y: 0 };
  
  protected defineControlButtons(): ControlButton[] {
    return [
      { id: 'up', label: '▲', isPressed: false },
      { id: 'down', label: '▼', isPressed: false },
      { id: 'left', label: '◀', isPressed: false },
      { id: 'right', label: '▶', isPressed: false }
    ];
  }
  
  protected handleGameClick(x: number, y: number): void {
    // Snake doesn't use game clicks, only button presses
  }
  
  render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    // Update direction based on button states
    if (this.getButtonState('up') && this.direction.y === 0) {
      this.direction = { x: 0, y: -1 };
    } else if (this.getButtonState('down') && this.direction.y === 0) {
      this.direction = { x: 0, y: 1 };
    } else if (this.getButtonState('left') && this.direction.x === 0) {
      this.direction = { x: -1, y: 0 };
    } else if (this.getButtonState('right') && this.direction.x === 0) {
      this.direction = { x: 1, y: 0 };
    }
    
    // Update snake position, draw game...
    // ... game logic ...
    
    // Always draw control panel at the end
    this.drawControlPanel(ctx, width, height);
  }
}
```

## API Reference

### KeyboardControlledMinigameBase

#### Methods

**`defineControlButtons(): ControlButton[]`**
- Override this to define your game's buttons
- Called once during construction
- Return array with button id and label (position calculated automatically)

**`getButtonState(buttonId: string): boolean`**
- Check if a button is currently pressed
- Use in `render()` method

**`getButtonPressDuration(buttonId: string): number`**
- Get how long a button has been held (in milliseconds)
- Useful for timing-based mechanics

**`releaseButton(buttonId: string): void`**
- Manually release a specific button
- Usually auto-managed, rarely needed

**`releaseAllButtons(): void`**
- Release all buttons at once
- Called automatically on `reset()`

**`drawControlPanel(ctx: CanvasRenderingContext2D, width: number, height: number): void`**
- Render the control panel
- **Call at the END of your `render()` method**
- Automatically calculates button positions and renders them

**`handleGameClick(x: number, y: number): void`** (abstract)
- Override to handle clicks in the game area
- Called only when clicking outside of control buttons
- Use for game-specific click interactions (if any)

#### Configuration

```typescript
interface KeyboardControlConfig extends CanvasMinigameConfig {
  showOnScreenButtons?: boolean;      // Default: true
  buttonPanelHeight?: number;         // Default: 100
}

// Usage
constructor() {
  super({
    name: 'My Game',
    showOnScreenButtons: true,
    buttonPanelHeight: 100
  });
}
```

## Current Usage

Currently, all 28 minigames extend `CanvasMinigameBase` and use mouse clicks exclusively. The `KeyboardControlledMinigameBase` is available for future games that might need directional controls.

## Testing

All E2E tests verify that games work correctly through mouse interaction:
- Button clicks are tested as canvas click events
- Game progression is validated
- Score tracking and game state are verified
- Control panel rendering doesn't interfere with game logic

## Migration Guide

To add control buttons to an existing game:

1. Change `extends CanvasMinigameBase` to `extends KeyboardControlledMinigameBase`
2. Implement `defineControlButtons()`
3. Implement `handleGameClick()` (even if empty)
4. Use `getButtonState()` in `render()` instead of keyboard listeners
5. Call `drawControlPanel()` at the end of `render()`
6. Remove any keyboard event listeners
7. Update E2E tests to use button clicks instead of keyboard input
