import { CanvasMinigameBase } from './canvas-minigame-base';

interface Enemy {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  destroyed: boolean;
}

export class GalagaGame extends CanvasMinigameBase {
  readonly id = 'galaga';
  readonly type = 'galaga' as const;

  private playerX = 200;
  private enemies: Enemy[] = [];
  private formations: Array<{ x: number; y: number }> = [];

  constructor(config?: any) {
    super({ ...config, name: config?.name ?? 'Galaga' });
  }

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Create formation
    if (this.formations.length === 0) {
      for (let row = 0; row < 2 + this.difficulty; row++) {
        for (let col = 0; col < 4; col++) {
          this.formations.push({
            x: col * 80 + 40,
            y: row * 60 + 20
          });
        }
      }
    }

    // Create enemies from formation
    if (this.enemies.length < this.formations.length) {
      const pos = this.formations[this.enemies.length];
      this.enemies.push({
        x: pos.x,
        y: pos.y,
        size: 10,
        vx: (Math.random() - 0.5) * 2,
        vy: 1 + Math.random(),
        destroyed: false
      });
    }

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    // Update and draw enemies
    for (const enemy of this.enemies) {
      if (!enemy.destroyed) {
        enemy.x += enemy.vx;
        enemy.y += enemy.vy * 0.5;

        // Wrap horizontally
        if (enemy.x < 0) enemy.vx *= -1;
        if (enemy.x > width) enemy.vx *= -1;

        // Draw enemy ship
        ctx.fillStyle = '#ff6b6b';
        ctx.beginPath();
        ctx.moveTo(enemy.x, enemy.y - enemy.size);
        ctx.lineTo(enemy.x - enemy.size, enemy.y + enemy.size);
        ctx.lineTo(enemy.x + enemy.size, enemy.y + enemy.size);
        ctx.closePath();
        ctx.fill();

        // Check bounds
        if (enemy.y > height) {
          this.endGame();
        }
      }
    }

    // Draw player
    ctx.fillStyle = '#00d4ff';
    ctx.beginPath();
    ctx.moveTo(this.playerX, height - 20);
    ctx.lineTo(this.playerX - 15, height - 5);
    ctx.lineTo(this.playerX + 15, height - 5);
    ctx.closePath();
    ctx.fill();

    // Draw score
    ctx.fillStyle = '#fff';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${this.getScore()}`, 10, 30);
    ctx.fillText(`Enemies: ${this.enemies.filter(e => !e.destroyed).length}`, 10, 60);

    // End game after time
    if (this.ticks > 600) {
      this.endGame();
    }
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver) {
      // Move player
      this.playerX = Math.max(15, Math.min(x, 400 - 15));

      // Shoot
      for (const enemy of this.enemies) {
        if (!enemy.destroyed) {
          const dist = Math.hypot(enemy.x - x, enemy.y - y);
          if (dist < 25) {
            enemy.destroyed = true;
            this.incrementScore(100);
          }
        }
      }
    }
  }

  reset(): void {
    super.reset();
    this.playerX = 200;
    this.enemies = [];
    this.formations = [];
  }
}
