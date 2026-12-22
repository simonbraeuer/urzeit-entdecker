import { CanvasMinigameBase } from './canvas-minigame-base';

interface Boulder {
  x: number;
  y: number;
  size: number;
  falling: boolean;
}

export class BoulderDashGame extends CanvasMinigameBase {
  readonly id = 'boulderdash';
  readonly type = 'boulderdash' as const;

  private playerX = 200;
  private playerY = 300;
  private playerSize = 10;
  private boulders: Boulder[] = [];

  constructor(config?: any) {
    super({ ...config, name: config?.name ?? 'Boulder Dash' });
  }

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Create boulders
    if (this.boulders.length < 2 + this.difficulty) {
      this.boulders.push({
        x: Math.random() * 300 + 50,
        y: 50,
        size: 15,
        falling: true
      });
    }

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    // Draw ground
    ctx.fillStyle = '#8b4513';
    ctx.fillRect(0, height - 50, width, 50);

    // Update boulders
    for (const boulder of this.boulders) {
      if (boulder.falling) {
        boulder.y += 2 + this.difficulty * 0.5;
      }

      // Draw boulder
      ctx.fillStyle = '#666';
      ctx.beginPath();
      ctx.arc(boulder.x, boulder.y, boulder.size, 0, Math.PI * 2);
      ctx.fill();

      // Collision with player
      if (
        Math.hypot(boulder.x - this.playerX, boulder.y - this.playerY) <
        boulder.size + this.playerSize
      ) {
        this.endGame();
      }

      // Ground collision
      if (boulder.y + boulder.size > height - 50) {
        boulder.falling = false;
      }

      // Off screen
      if (boulder.y > height) {
        boulder.y = -20;
        boulder.falling = true;
      }
    }

    // Draw player
    ctx.fillStyle = '#00d4ff';
    ctx.beginPath();
    ctx.arc(this.playerX, this.playerY, this.playerSize, 0, Math.PI * 2);
    ctx.fill();

    // Draw score
    ctx.fillStyle = '#fff';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${this.getScore()}`, 10, 30);
    ctx.fillText(`Avoided: ${Math.floor(this.ticks / 10)}`, 10, 60);

    // End after time
    if (this.ticks > 600) {
      this.incrementScore(500);
      this.endGame();
    }
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver) {
      // Move player
      this.playerX = Math.max(this.playerSize, Math.min(x, 400 - this.playerSize));
      this.playerY = Math.max(this.playerSize, Math.min(y, 350));
    }
  }

  reset(): void {
    super.reset();
    this.playerX = 200;
    this.playerY = 300;
    this.boulders = [];
  }
}
