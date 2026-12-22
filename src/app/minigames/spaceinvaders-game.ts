import { CanvasMinigameBase } from './canvas-minigame-base';

interface Enemy {
  x: number;
  y: number;
  size: number;
  dead: boolean;
}

export class SpaceInvadersGame extends CanvasMinigameBase {
  readonly id = 'spaceinvaders';
  readonly type = 'spaceinvaders' as const;

  private enemies: Enemy[] = [];
  private playerX = 200;
  private playerSize = 15;

  constructor(config?: any) {
    super({ ...config, name: config?.name ?? 'Space Invaders' });
  }

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Create enemies if needed
    if (this.enemies.length < 2 + this.difficulty) {
      this.enemies.push({
        x: Math.random() * (width - 30) + 15,
        y: -20,
        size: 10,
        dead: false
      });
    }

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    // Update enemies
    for (const enemy of this.enemies) {
      if (!enemy.dead) {
        enemy.y += 1 + this.difficulty * 0.5;
      }
    }

    // Draw enemies
    ctx.fillStyle = '#ff6b6b';
    for (const enemy of this.enemies) {
      if (!enemy.dead) {
        ctx.fillRect(enemy.x - enemy.size, enemy.y - enemy.size, enemy.size * 2, enemy.size * 2);
      }
    }

    // Draw player
    ctx.fillStyle = '#00d4ff';
    ctx.fillRect(this.playerX - this.playerSize, height - 25, this.playerSize * 2, 15);

    // Check game over
    for (const enemy of this.enemies) {
      if (enemy.y > height) {
        this.endGame();
      }
    }

    // Remove dead enemies from list
    this.enemies = this.enemies.filter(e => !e.dead && e.y <= height);

    // Draw score
    ctx.fillStyle = '#fff';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${this.getScore()}`, 10, 30);
    ctx.fillText(`Enemies: ${this.enemies.filter(e => !e.dead).length}`, 10, 60);

    // End game after time
    if (this.ticks > 600) {
      this.endGame();
    }
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver) {
      // Move player
      this.playerX = Math.max(this.playerSize, Math.min(x, 400 - this.playerSize));
      
      // Shoot: check collision with enemies
      for (const enemy of this.enemies) {
        if (!enemy.dead) {
          const dist = Math.hypot(enemy.x - x, enemy.y - y);
          if (dist < 25) {
            enemy.dead = true;
            this.incrementScore(100);
          }
        }
      }
    }
  }

  reset(): void {
    super.reset();
    this.enemies = [];
    this.playerX = 200;
  }
}
