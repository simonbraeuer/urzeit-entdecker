import { CanvasMinigameBase } from './canvas-minigame-base';

interface Enemy {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
}

export class AvoidGame extends CanvasMinigameBase {
  readonly id = 'avoid';
  readonly type = 'avoid' as const;

  private enemies: Enemy[] = [];
  private playerX = 50;
  private playerY = 150;
  private playerSize = 12;

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Create enemies if needed
    if (this.enemies.length < 2 + this.difficulty) {
      this.enemies.push({
        x: Math.random() * width,
        y: -20,
        size: 10,
        vx: (Math.random() - 0.5) * 2,
        vy: 1 + this.difficulty * 0.5
      });
    }

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    // Move and draw enemies
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const enemy = this.enemies[i];
      enemy.x += enemy.vx;
      enemy.y += enemy.vy;

      ctx.fillStyle = '#ff4444';
      ctx.fillRect(enemy.x - enemy.size, enemy.y - enemy.size, enemy.size * 2, enemy.size * 2);

      // Check collision
      const dist = Math.hypot(this.playerX - enemy.x, this.playerY - enemy.y);
      if (dist < this.playerSize + enemy.size) {
        this.endGame();
      }

      // Remove if off screen
      if (enemy.y > height) {
        this.enemies.splice(i, 1);
        this.incrementScore(10);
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
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver) {
      this.playerX = Math.max(this.playerSize, Math.min(x, 400 - this.playerSize));
    }
  }

  reset(): void {
    super.reset();
    this.enemies = [];
    this.playerX = 50;
    this.playerY = 150;
  }
}