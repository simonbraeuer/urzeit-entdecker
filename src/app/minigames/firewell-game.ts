import { CanvasMinigameBase } from './canvas-minigame-base';

interface Flame {
  x: number;
  y: number;
  size: number;
  age: number;
}

export class FirewellGame extends CanvasMinigameBase {
  readonly id = 'firewell';
  readonly type = 'firewell' as const;

  private flames: Flame[] = [];

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Create flames with random clicks
    if (Math.random() < 0.3) {
      this.flames.push({
        x: Math.random() * (width - 20) + 10,
        y: Math.random() * (height - 20) + 10,
        size: 15,
        age: 0
      });
    }

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    // Update and draw flames
    for (let i = this.flames.length - 1; i >= 0; i--) {
      const flame = this.flames[i];
      flame.age++;

      const opacity = 1 - flame.age / 60;
      ctx.globalAlpha = Math.max(0, opacity);

      ctx.fillStyle = '#ff6b00';
      ctx.beginPath();
      ctx.arc(flame.x, flame.y, flame.size, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffaa00';
      ctx.beginPath();
      ctx.arc(flame.x, flame.y, flame.size * 0.6, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = 1;

      if (flame.age > 60) {
        this.flames.splice(i, 1);
      }
    }

    // Always increase score over time
    this.incrementScore(0.1);

    // Draw score
    ctx.fillStyle = '#fff';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${this.getScore()}`, 10, 30);
    ctx.fillText(`Time: ${Math.floor(this.ticks / 60)}s`, 10, 60);

    // End game after 300 ticks
    if (this.ticks > 300) {
      this.endGame();
    }
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver) {
      for (const flame of this.flames) {
        const dist = Math.hypot(flame.x - x, flame.y - y);
        if (dist < flame.size + 15) {
          this.incrementScore(50);
        }
      }
    }
  }

  reset(): void {
    super.reset();
    this.flames = [];
  }
}