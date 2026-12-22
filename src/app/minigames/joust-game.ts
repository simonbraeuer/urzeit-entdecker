import { CanvasMinigameBase } from './canvas-minigame-base';

interface Platform {
  x: number;
  y: number;
  moving: boolean;
}

export class JoustGame extends CanvasMinigameBase {
  readonly id = 'joust';
  readonly type = 'joust' as const;

  private playerY = 300;
  private playerVy = 0;
  private playerX = 200;
  private enemies: Array<{ x: number; y: number; size: number; defeated: boolean }> = [];
  private platforms: Platform[] = [];

  constructor(config?: any) {
    super({ ...config, name: config?.name ?? 'Joust' });
  }

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Create platforms
    if (this.platforms.length === 0) {
      this.platforms = [
        { x: 50, y: 350, moving: false },
        { x: 100, y: 250, moving: false },
        { x: 50, y: 150, moving: false },
        { x: 100, y: 50, moving: false }
      ];
    }

    // Create enemies
    if (this.enemies.length < 1 + this.difficulty) {
      this.enemies.push({
        x: Math.random() * 300 + 50,
        y: 100,
        size: 10,
        defeated: false
      });
    }

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    // Apply gravity
    this.playerVy += 0.4;
    this.playerY += this.playerVy;

    // Platform collision
    for (const platform of this.platforms) {
      if (
        this.playerVy >= 0 &&
        this.playerY + 15 >= platform.y &&
        this.playerY + 15 <= platform.y + 10 &&
        this.playerX > platform.x - 5 &&
        this.playerX < platform.x + 50 + 5
      ) {
        this.playerVy = -8;
      }
    }

    // Draw platforms
    ctx.fillStyle = '#8b4513';
    for (const platform of this.platforms) {
      ctx.fillRect(platform.x, platform.y, 50, 10);
    }

    // Update and draw enemies
    for (const enemy of this.enemies) {
      if (!enemy.defeated) {
        // Simple AI: move toward player
        if (enemy.x < this.playerX) enemy.x += 1 + this.difficulty * 0.5;
        else enemy.x -= 1 + this.difficulty * 0.5;

        // Draw enemy
        ctx.fillStyle = '#ff6b6b';
        ctx.beginPath();
        ctx.arc(enemy.x, enemy.y, enemy.size, 0, Math.PI * 2);
        ctx.fill();

        // Check collision
        if (
          Math.hypot(enemy.x - this.playerX, enemy.y - this.playerY) < enemy.size + 15
        ) {
          enemy.defeated = true;
          this.incrementScore(200);
        }
      }
    }

    // Draw player
    ctx.fillStyle = '#00d4ff';
    ctx.beginPath();
    ctx.moveTo(this.playerX, this.playerY - 15);
    ctx.lineTo(this.playerX - 10, this.playerY);
    ctx.lineTo(this.playerX + 10, this.playerY);
    ctx.closePath();
    ctx.fill();

    // Check fall
    if (this.playerY > height) {
      this.endGame();
    }

    // Draw score
    ctx.fillStyle = '#fff';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${this.getScore()}`, 10, 30);
    ctx.fillText(`Enemies: ${this.enemies.filter(e => !e.defeated).length}`, 10, 60);
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver) {
      // Move player
      this.playerX = Math.max(10, Math.min(x, 390));
      
      // Jump input
      if (y < this.playerY && this.playerVy > -5) {
        this.playerVy = -10;
      }
    }
  }

  reset(): void {
    super.reset();
    this.playerX = 200;
    this.playerY = 300;
    this.playerVy = 0;
    this.enemies = [];
    this.platforms = [];
  }
}
