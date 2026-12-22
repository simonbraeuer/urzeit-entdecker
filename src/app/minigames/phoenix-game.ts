import { CanvasMinigameBase } from './canvas-minigame-base';

interface Enemy {
  x: number;
  y: number;
  size: number;
  speed: number;
  destroyed: boolean;
}

export class PhoenixGame extends CanvasMinigameBase {
  readonly id = 'phoenix';
  readonly type = 'phoenix' as const;

  private playerX = 200;
  private playerY = 300;
  private playerVy = 0;
  private enemies: Enemy[] = [];
  private isFlying = false;

  constructor(config?: any) {
    super({ ...config, name: config?.name ?? 'Phoenix' });
  }

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Create enemies
    if (this.enemies.length < 2 + this.difficulty) {
      this.enemies.push({
        x: Math.random() * width,
        y: 50,
        size: 10,
        speed: 1 + Math.random() + this.difficulty * 0.5,
        destroyed: false
      });
    }

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    // Update player gravity
    if (!this.isFlying) {
      this.playerVy += 0.4;
    } else {
      this.playerVy = -3;
      this.isFlying = false;
    }
    this.playerY += this.playerVy;

    // Keep in bounds vertically
    if (this.playerY > height - 30) {
      this.playerY = height - 30;
      this.playerVy = 0;
    }

    // Draw ground
    ctx.fillStyle = '#666';
    ctx.fillRect(0, height - 20, width, 20);

    // Update and draw enemies
    for (const enemy of this.enemies) {
      if (!enemy.destroyed) {
        enemy.x += enemy.speed;
        if (enemy.x > width) enemy.x = -10;

        // Draw enemy
        ctx.fillStyle = '#ff6b6b';
        ctx.beginPath();
        ctx.moveTo(enemy.x, enemy.y - enemy.size);
        ctx.lineTo(enemy.x - enemy.size, enemy.y + enemy.size);
        ctx.lineTo(enemy.x + enemy.size, enemy.y + enemy.size);
        ctx.closePath();
        ctx.fill();

        // Check collision
        if (
          Math.hypot(enemy.x - this.playerX, enemy.y - this.playerY) <
          enemy.size + 12
        ) {
          enemy.destroyed = true;
          this.incrementScore(100);
        }

        // Enemy hits player from above
        if (this.playerVy < 0 && this.playerY < enemy.y) {
          if (
            Math.hypot(enemy.x - this.playerX, enemy.y - this.playerY) <
            enemy.size + 12
          ) {
            this.endGame();
          }
        }
      }
    }

    // Draw player (phoenix bird)
    ctx.fillStyle = '#ffd700';
    ctx.save();
    ctx.translate(this.playerX, this.playerY);
    if (this.playerVy < 0) {
      ctx.rotate(-0.3);
    } else {
      ctx.rotate(0.3);
    }
    ctx.beginPath();
    ctx.moveTo(12, 0);
    ctx.lineTo(-10, -8);
    ctx.lineTo(-5, 0);
    ctx.lineTo(-10, 8);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Draw score
    ctx.fillStyle = '#fff';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${this.getScore()}`, 10, 30);
    ctx.fillText(`Enemies: ${this.enemies.filter(e => !e.destroyed).length}`, 10, 60);

    // End after time
    if (this.ticks > 600) {
      this.endGame();
    }
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver) {
      // Move horizontally
      this.playerX = Math.max(10, Math.min(x, 390));

      // Fly up
      this.isFlying = true;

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
    this.playerY = 300;
    this.playerVy = 0;
    this.isFlying = false;
    this.enemies = [];
  }
}
