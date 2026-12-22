import { CanvasMinigameBase } from './canvas-minigame-base';

interface Platform {
  x: number;
  y: number;
  width: number;
}

export class LunarLanderGame extends CanvasMinigameBase {
  readonly id = 'lunarlander';
  readonly type = 'lunarlander' as const;

  private shipX = 200;
  private shipY = 50;
  private shipVy = 0;
  private fuel = 100;
  private landingPlatform: Platform;

  constructor(config?: any) {
    super({ ...config, name: config?.name ?? 'Lunar Lander' });
    this.landingPlatform = { x: 150, y: 350, width: 100 };
  }

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    // Apply gravity
    this.shipVy += 0.3;

    // Update position
    this.shipY += this.shipVy;

    // Draw terrain/ground
    ctx.fillStyle = '#666';
    ctx.fillRect(0, height - 50, width, 50);

    // Draw landing platform
    ctx.fillStyle = '#00ff00';
    ctx.fillRect(this.landingPlatform.x, this.landingPlatform.y, this.landingPlatform.width, 10);

    // Draw ship
    ctx.fillStyle = '#00d4ff';
    ctx.fillRect(this.shipX - 10, this.shipY, 20, 25);
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(this.shipX - 5, this.shipY + 25, 10, 8);

    // Draw fuel indicator
    ctx.fillStyle = '#fff';
    ctx.font = '16px Arial';
    ctx.fillText(`Fuel: ${Math.floor(this.fuel)}`, 10, 30);
    ctx.fillText(`Speed: ${Math.abs(this.shipVy).toFixed(1)}`, 10, 60);
    ctx.fillText(`Score: ${this.getScore()}`, 10, 90);

    // Check landing
    if (
      this.shipY + 25 >= this.landingPlatform.y &&
      this.shipX >= this.landingPlatform.x - 10 &&
      this.shipX <= this.landingPlatform.x + this.landingPlatform.width
    ) {
      if (Math.abs(this.shipVy) < 3) {
        this.incrementScore(500);
        this.endGame();
      } else {
        this.endGame();
      }
    }

    // Check crash
    if (this.shipY > height) {
      this.endGame();
    }

    // Check fuel
    if (this.fuel <= 0) {
      this.endGame();
    }
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver && this.fuel > 0) {
      // Thrust: reduce falling speed
      this.shipVy -= 0.8;
      this.fuel -= 2;
      this.shipX = Math.max(0, Math.min(x, 400));
    }
  }

  reset(): void {
    super.reset();
    this.shipX = 200;
    this.shipY = 50;
    this.shipVy = 0;
    this.fuel = 100;
  }
}
