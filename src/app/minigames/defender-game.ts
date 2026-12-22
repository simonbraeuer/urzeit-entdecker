import { CanvasMinigameBase } from './canvas-minigame-base';

interface Enemy {
  x: number;
  y: number;
  size: number;
  speed: number;
  destroyed: boolean;
}

export class DefenderGame extends CanvasMinigameBase {
  readonly id = 'defender';
  readonly type = 'defender' as const;

  private baseX = 200;
  private baseSize = 20;
  private enemies: Enemy[] = [];
  private playerX = 200;

  constructor(config?: any) {
    super({ ...config, name: config?.name ?? 'Defender' });
  }

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Create enemies
    if (this.enemies.length < 2 + this.difficulty) {
      this.enemies.push({
        x: Math.random() * width,
        y: 50 + Math.random() * 100,
        size: 8,
        speed: 1 + Math.random() + this.difficulty * 0.5,
        destroyed: false
      });
    }

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    // Draw base
    ctx.fillStyle = '#00ff00';
    ctx.fillRect(this.baseX - this.baseSize, height - 40, this.baseSize * 2, 30);

    // Update and draw enemies
    for (const enemy of this.enemies) {
      if (!enemy.destroyed) {
        // Move toward base
        if (enemy.x < this.baseX) {
          enemy.x += enemy.speed;
        } else {
          enemy.x -= enemy.speed;
        }
        enemy.y += 0.5;

        // Draw enemy
        ctx.fillStyle = '#ff6b6b';
        ctx.beginPath();
        ctx.arc(enemy.x, enemy.y, enemy.size, 0, Math.PI * 2);
        ctx.fill();

        // Check base collision
        if (
          Math.hypot(enemy.x - this.baseX, enemy.y - (height - 25)) < enemy.size + this.baseSize
        ) {
          this.endGame();
        }
      }
    }

    // Draw cannon/defender
    ctx.fillStyle = '#00d4ff';
    ctx.save();
    ctx.translate(this.playerX, height - 50);
    ctx.rotate(Math.atan2(150 - height, this.playerX - this.baseX));
    ctx.fillRect(-5, -20, 10, 20);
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
      // Move cannon
      this.playerX = Math.max(0, Math.min(x, 400));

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
  }
}
