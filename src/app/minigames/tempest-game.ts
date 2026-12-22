import { CanvasMinigameBase } from './canvas-minigame-base';

interface Enemy {
  x: number;
  y: number;
  size: number;
  angle: number;
  destroyed: boolean;
}

export class TempestGame extends CanvasMinigameBase {
  readonly id = 'tempest';
  readonly type = 'tempest' as const;

  private playerAngle = 0;
  private enemies: Enemy[] = [];
  private radius = 150;
  private centerX = 200;
  private centerY = 200;

  constructor(config?: any) {
    super({ ...config, name: config?.name ?? 'Tempest' });
  }

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Create enemies
    if (this.enemies.length < 2 + this.difficulty) {
      this.enemies.push({
        x: 0,
        y: 0,
        size: 10,
        angle: Math.random() * Math.PI * 2,
        destroyed: false
      });
    }

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    // Draw tunnel (circle)
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(this.centerX, this.centerY, this.radius, 0, Math.PI * 2);
    ctx.stroke();

    // Draw inner tunnel
    ctx.strokeStyle = '#666';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(this.centerX, this.centerY, this.radius - 30, 0, Math.PI * 2);
    ctx.stroke();

    // Update and draw enemies
    for (const enemy of this.enemies) {
      if (!enemy.destroyed) {
        // Move along tunnel spiral
        enemy.angle += 0.02 + this.difficulty * 0.01;

        // Calculate position on tunnel
        const distance = this.radius - (enemy.angle % (Math.PI * 2)) * 10;
        const x = this.centerX + Math.cos(enemy.angle) * distance;
        const y = this.centerY + Math.sin(enemy.angle) * distance;

        enemy.x = x;
        enemy.y = y;

        // Draw enemy
        ctx.fillStyle = '#ff6b6b';
        ctx.beginPath();
        ctx.arc(enemy.x, enemy.y, enemy.size, 0, Math.PI * 2);
        ctx.fill();

        // Check if reached center
        if (distance < 40) {
          this.endGame();
        }
      }
    }

    // Draw player
    const playerX = this.centerX + Math.cos(this.playerAngle) * this.radius;
    const playerY = this.centerY + Math.sin(this.playerAngle) * this.radius;

    ctx.fillStyle = '#00d4ff';
    ctx.fillRect(playerX - 10, playerY - 10, 20, 20);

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
      // Calculate angle from center to click
      const dx = x - this.centerX;
      const dy = y - this.centerY;
      this.playerAngle = Math.atan2(dy, dx);

      // Shoot
      for (const enemy of this.enemies) {
        if (!enemy.destroyed) {
          const dist = Math.hypot(enemy.x - x, enemy.y - y);
          if (dist < 30) {
            enemy.destroyed = true;
            this.incrementScore(100);
          }
        }
      }
    }
  }

  reset(): void {
    super.reset();
    this.playerAngle = 0;
    this.enemies = [];
  }
}
