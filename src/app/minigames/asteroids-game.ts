import { CanvasMinigameBase } from './canvas-minigame-base';

interface Asteroid {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  destroyed: boolean;
}

export class AsteroidsGame extends CanvasMinigameBase {
  readonly id = 'asteroids';
  readonly type = 'asteroids' as const;

  private playerX = 200;
  private playerY = 300;
  private playerRotation = 0;
  private asteroids: Asteroid[] = [];

  constructor(config?: any) {
    super({ ...config, name: config?.name ?? 'Asteroids' });
  }

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Create asteroids
    if (this.asteroids.length < 3 + this.difficulty) {
      this.asteroids.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        size: 15 + Math.random() * 10,
        rotation: Math.random() * Math.PI * 2,
        destroyed: false
      });
    }

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    // Update and draw asteroids
    for (const ast of this.asteroids) {
      if (!ast.destroyed) {
        ast.x += ast.vx;
        ast.y += ast.vy;
        ast.rotation += 0.05;

        // Wrap around
        if (ast.x < 0) ast.x = width;
        if (ast.x > width) ast.x = 0;
        if (ast.y < 0) ast.y = height;
        if (ast.y > height) ast.y = 0;

        // Draw asteroid
        ctx.save();
        ctx.translate(ast.x, ast.y);
        ctx.rotate(ast.rotation);
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const angle = (i / 8) * Math.PI * 2;
          const size = ast.size * (0.7 + Math.sin(angle) * 0.3);
          const x = Math.cos(angle) * size;
          const y = Math.sin(angle) * size;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.restore();

        // Collision with player
        const dist = Math.hypot(ast.x - this.playerX, ast.y - this.playerY);
        if (dist < ast.size + 15) {
          this.endGame();
        }
      }
    }

    // Draw player
    ctx.save();
    ctx.translate(this.playerX, this.playerY);
    ctx.rotate(this.playerRotation);
    ctx.fillStyle = '#00d4ff';
    ctx.beginPath();
    ctx.moveTo(15, 0);
    ctx.lineTo(-10, -10);
    ctx.lineTo(-5, 0);
    ctx.lineTo(-10, 10);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Draw score
    ctx.fillStyle = '#fff';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${this.getScore()}`, 10, 30);
    ctx.fillText(`Asteroids: ${this.asteroids.filter(a => !a.destroyed).length}`, 10, 60);

    // End after time
    if (this.ticks > 600) {
      this.incrementScore(100);
      this.endGame();
    }
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver) {
      // Rotate player toward click
      this.playerRotation = Math.atan2(y - this.playerY, x - this.playerX) - Math.PI / 2;

      // Shoot: check collision
      for (const ast of this.asteroids) {
        if (!ast.destroyed) {
          const dist = Math.hypot(ast.x - x, ast.y - y);
          if (dist < ast.size + 10) {
            ast.destroyed = true;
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
    this.playerRotation = 0;
    this.asteroids = [];
  }
}
