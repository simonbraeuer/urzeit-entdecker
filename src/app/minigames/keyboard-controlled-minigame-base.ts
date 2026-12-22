import { CanvasMinigameBase, CanvasMinigameConfig } from './canvas-minigame-base';

export interface ControlButton {
  id: string;
  label: string;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  isPressed: boolean;
}

export interface KeyboardControlConfig extends CanvasMinigameConfig {
  showOnScreenButtons?: boolean;
  buttonPanelHeight?: number;
}

/**
 * Base class for minigames that require keyboard-like controls.
 * 
 * This class enforces a mouse-only design by providing on-screen button controls
 * styled like a game controller when appropriate. All keyboard-based games should 
 * extend this class and define their control buttons.
 * 
 * Features:
 * - Standardized on-screen button panel (rendered near HUD at bottom)
 * - Game controller-style layouts (D-pad for directional, ABXY for action buttons)
 * - Button state management (pressed/released)
 * - Button click detection
 * - Automatic button layout and positioning
 * - Customizable button styling
 * 
 * Layout Detection:
 * - D-pad layout: buttons with ids 'up', 'down', 'left', 'right'
 * - ABXY layout: buttons with ids 'a', 'b', 'x', 'y'
 * - Linear layout: any other combination (default)
 * 
 * Usage:
 * 1. Extend this class instead of CanvasMinigameBase
 * 2. Define your buttons in defineControlButtons() - only specify id and label
 * 3. Use getButtonState(buttonId) in your game logic to check button state
 * 4. Call drawControlPanel(ctx, width, height) at the END of your render() method
 * 5. Call handleClick normally - button detection is automatic
 * 
 * Example - D-pad style:
 * ```typescript
 * class MyGame extends KeyboardControlledMinigameBase {
 *   protected defineControlButtons(): ControlButton[] {
 *     return [
 *       { id: 'up', label: '▲', isPressed: false },
 *       { id: 'down', label: '▼', isPressed: false },
 *       { id: 'left', label: '◀', isPressed: false },
 *       { id: 'right', label: '▶', isPressed: false }
 *     ];
 *   }
 *   
 *   render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
 *     if (this.getButtonState('up')) { /* ... */ }
 *     this.drawControlPanel(ctx, width, height);
 *   }
 * }
 * ```
 * 
 * Example - ABXY style:
 * ```typescript
 * class MyGame extends KeyboardControlledMinigameBase {
 *   protected defineControlButtons(): ControlButton[] {
 *     return [
 *       { id: 'a', label: 'A', isPressed: false },
 *       { id: 'b', label: 'B', isPressed: false },
 *       { id: 'x', label: 'X', isPressed: false },
 *       { id: 'y', label: 'Y', isPressed: false }
 *     ];
 *   }
 * }
 * ```
 */
export abstract class KeyboardControlledMinigameBase extends CanvasMinigameBase {
  protected controlButtons: ControlButton[] = [];
  protected showOnScreenButtons: boolean = true;
  protected buttonPanelHeight: number = 100;
  private buttonPressStartTime: Map<string, number> = new Map();

  constructor(config?: KeyboardControlConfig) {
    super(config);
    this.showOnScreenButtons = config?.showOnScreenButtons ?? true;
    this.buttonPanelHeight = config?.buttonPanelHeight ?? 100;
    this.controlButtons = this.defineControlButtons();
  }

  /**
   * Override this method to define the control buttons for your game.
   * Only specify id and label; x, y, width, height are calculated automatically.
   */
  protected abstract defineControlButtons(): ControlButton[];

  /**
   * Check if a button is currently pressed.
   */
  protected getButtonState(buttonId: string): boolean {
    const button = this.controlButtons.find(b => b.id === buttonId);
    return button?.isPressed ?? false;
  }

  /**
   * Get button press duration in milliseconds.
   * Useful for games that need to know how long a button has been held.
   */
  protected getButtonPressDuration(buttonId: string): number {
    const startTime = this.buttonPressStartTime.get(buttonId);
    if (!startTime) return 0;
    return Date.now() - startTime;
  }

  /**
   * Override handleClick to detect button clicks and game area clicks.
   */
  override handleClick(x: number, y: number): void {
    // Check if any button was clicked
    let buttonClicked = false;
    for (const button of this.controlButtons) {
      if (button.x !== undefined && button.y !== undefined && 
          button.width !== undefined && button.height !== undefined &&
          this.isPointInButton(x, y, button)) {
        button.isPressed = true;
        if (!this.buttonPressStartTime.has(button.id)) {
          this.buttonPressStartTime.set(button.id, Date.now());
        }
        buttonClicked = true;
      }
    }

    // If no button was clicked, pass to game-specific click handler
    if (!buttonClicked) {
      this.handleGameClick(x, y);
    }
  }

  /**
   * Override this method to handle game-specific clicks.
   * This is called when the user clicks in the game area (not on control buttons).
   */
  protected abstract handleGameClick(x: number, y: number): void;

  /**
   * Check if a point is within a button's bounds.
   */
  private isPointInButton(x: number, y: number, button: ControlButton): boolean {
    if (button.x === undefined || button.y === undefined || 
        button.width === undefined || button.height === undefined) {
      return false;
    }
    return (
      x >= button.x &&
      x <= button.x + button.width &&
      y >= button.y &&
      y <= button.y + button.height
    );
  }

  /**
   * Release a button.
   */
  protected releaseButton(buttonId: string): void {
    const button = this.controlButtons.find(b => b.id === buttonId);
    if (button) {
      button.isPressed = false;
      this.buttonPressStartTime.delete(buttonId);
    }
  }

  /**
   * Release all buttons.
   */
  protected releaseAllButtons(): void {
    for (const button of this.controlButtons) {
      button.isPressed = false;
    }
    this.buttonPressStartTime.clear();
  }

  /**
   * Detect layout type based on button IDs.
   */
  private detectLayoutType(): 'dpad' | 'abxy' | 'linear' {
    const ids = new Set(this.controlButtons.map(b => b.id));
    if (ids.has('up') && ids.has('down') && ids.has('left') && ids.has('right')) {
      return 'dpad';
    }
    if (ids.has('a') && ids.has('b') && ids.has('x') && ids.has('y')) {
      return 'abxy';
    }
    return 'linear';
  }

  /**
   * Calculate button positions for D-pad layout (cross pattern).
   */
  private calculateDPadPositions(centerX: number, centerY: number, buttonSize: number): void {
    const spacing = 8;
    for (const button of this.controlButtons) {
      switch (button.id) {
        case 'up':
          button.x = centerX;
          button.y = centerY - buttonSize - spacing;
          break;
        case 'down':
          button.x = centerX;
          button.y = centerY + buttonSize + spacing;
          break;
        case 'left':
          button.x = centerX - buttonSize - spacing;
          button.y = centerY;
          break;
        case 'right':
          button.x = centerX + buttonSize + spacing;
          button.y = centerY;
          break;
      }
      button.width = buttonSize;
      button.height = buttonSize;
    }
  }

  /**
   * Calculate button positions for ABXY layout (diamond pattern).
   */
  private calculateABXYPositions(centerX: number, centerY: number, buttonSize: number): void {
    const spacing = 8;
    for (const button of this.controlButtons) {
      switch (button.id) {
        case 'y':
          button.x = centerX;
          button.y = centerY - buttonSize - spacing;
          break;
        case 'a':
          button.x = centerX;
          button.y = centerY + buttonSize + spacing;
          break;
        case 'x':
          button.x = centerX - buttonSize - spacing;
          button.y = centerY;
          break;
        case 'b':
          button.x = centerX + buttonSize + spacing;
          button.y = centerY;
          break;
      }
      button.width = buttonSize;
      button.height = buttonSize;
    }
  }

  /**
   * Calculate button positions for linear layout.
   */
  private calculateLinearPositions(
    width: number,
    panelY: number,
    buttonCount: number
  ): void {
    if (buttonCount === 0) return;

    const buttonWidth = Math.min(50, (width - 20) / buttonCount);
    const buttonHeight = this.buttonPanelHeight - 10;
    const totalButtonsWidth = buttonCount * buttonWidth;
    const startX = (width - totalButtonsWidth) / 2;

    this.controlButtons.forEach((button, index) => {
      button.x = startX + index * buttonWidth + 5;
      button.y = panelY + 5;
      button.width = buttonWidth - 10;
      button.height = buttonHeight;
    });
  }

  /**
   * Draw the control panel with buttons. Call this at the END of your render() method.
   */
  protected drawControlPanel(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number
  ): void {
    if (!this.showOnScreenButtons || this.controlButtons.length === 0) return;

    const panelY = height - this.buttonPanelHeight;
    const layoutType = this.detectLayoutType();

    // Calculate button positions based on layout type
    if (layoutType === 'dpad' || layoutType === 'abxy') {
      const buttonSize = 40;
      const centerX = width / 2;
      const centerY = panelY + this.buttonPanelHeight / 2;

      if (layoutType === 'dpad') {
        this.calculateDPadPositions(centerX, centerY, buttonSize);
      } else {
        this.calculateABXYPositions(centerX, centerY, buttonSize);
      }
    } else {
      this.calculateLinearPositions(width, panelY, this.controlButtons.length);
    }

    // Draw panel background (semi-transparent)
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(0, panelY, width, this.buttonPanelHeight);

    // Draw panel border
    ctx.strokeStyle = '#FFD700';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, panelY, width, this.buttonPanelHeight);

    // Draw buttons
    for (const button of this.controlButtons) {
      this.drawControlButton(ctx, button, layoutType);
    }

    // Draw label
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 12px Arial';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const layoutLabel = layoutType === 'dpad' ? 'D-Pad' : layoutType === 'abxy' ? 'Controls' : 'Controls';
    ctx.fillText(layoutLabel + ':', 8, panelY + this.buttonPanelHeight / 2);
  }

  /**
   * Draw a single control button with controller-style appearance.
   */
  private drawControlButton(
    ctx: CanvasRenderingContext2D,
    button: ControlButton,
    layoutType: string
  ): void {
    if (button.x === undefined || button.y === undefined || 
        button.width === undefined || button.height === undefined) {
      return;
    }

    const isCircular = layoutType === 'dpad' || layoutType === 'abxy';
    const baseColor = button.isPressed ? '#ff6b6b' : '#4a5568';
    const borderColor = button.isPressed ? '#ff8787' : '#fbbf24';
    const shadowOffset = button.isPressed ? 1 : 3;

    ctx.save();

    if (isCircular) {
      // Draw circular button (game controller style)
      const centerX = button.x + button.width / 2;
      const centerY = button.y + button.height / 2;
      const radius = button.width / 2;

      // Draw shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.beginPath();
      ctx.arc(centerX + shadowOffset, centerY + shadowOffset, radius, 0, Math.PI * 2);
      ctx.fill();

      // Draw button background
      ctx.fillStyle = baseColor;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.fill();

      // Draw button border
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Draw button label
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 18px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(button.label, centerX, centerY);
    } else {
      // Draw rectangular button (linear layout)
      // Draw shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.fillRect(button.x + shadowOffset, button.y + shadowOffset, button.width, button.height);

      // Draw button background
      ctx.fillStyle = baseColor;
      ctx.fillRect(button.x, button.y, button.width, button.height);

      // Draw button border
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 2;
      ctx.strokeRect(button.x, button.y, button.width, button.height);

      // Draw button label
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(button.label, button.x + button.width / 2, button.y + button.height / 2);
    }

    ctx.restore();
  }

  /**
   * Reset button states when resetting the game.
   */
  override reset(): void {
    super.reset();
    this.releaseAllButtons();
  }
}
