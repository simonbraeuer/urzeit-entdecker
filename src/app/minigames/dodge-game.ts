import { CanvasMinigameBase } from './canvas-minigame-base';

interface Obstacle {
  x: number;
  y: number;
  width: number;
  height: number;
  vy: number;
}

export class DodgeGame extends CanvasMinigameBase {
  readonly id = 'dodge';
  readonly type = 'dodge' as const;

  private obstacles: Obstacle[] = [];
  private playerX = 50;
  private playerY = 250;
  private playerSize = 15;

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Create obstacles
    if (this.ticks % (20 - this.difficulty * 2) === 0) {
      this.obstacles.push({
        x: Math.random() * (width - 50) + 25,
        y: -30,
        width: 30 + Math.random() * 20,
        height: 20,
        vy: 2 + this.difficulty * 0.5
      });
    }

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    // Move and draw obstacles
    for (let i = this.obstacles.length - 1; i >= 0; i--) {
      const obs = this.obstacles[i];
      obs.y += obs.vy;

      ctx.fillStyle = '#ff4444';
      ctx.fillRect(obs.x - obs.width / 2, obs.y, obs.width, obs.height);

      // Check collision
      if (Math.hypot(this.playerX - (obs.x + obs.width / 2), this.playerY - (obs.y + obs.height / 2)) < this.playerSize + 20) {
        this.endGame();
      }

      // Remove if off screen
      if (obs.y > height) {
        this.obstacles.splice(i, 1);
        this.incrementScore(10);
      }
    }

    // Draw player
    ctx.fillStyle = '#00d4ff';
    ctx.beginPath();
    ctx.arc(this.playerX, this.playerY, this.playerSize, 0, Math.PI * 2);
    ctx.fill();

    // Draw score and time
    ctx.fillStyle = '#fff';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${this.getScore()}`, 10, 30);
    ctx.fillText(`Time: ${Math.floor(this.ticks / 60)}s`, 10, 60);
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver) {
      this.playerX = Math.max(this.playerSize, Math.min(x, 400 - this.playerSize));
    }
  }

  reset(): void {
    super.reset();
    this.obstacles = [];
    this.playerX = 50;
    this.playerY = 250;
  }
}