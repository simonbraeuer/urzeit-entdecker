import { CanvasMinigameBase } from './canvas-minigame-base';

interface Platform {
  x: number;
  y: number;
  width: number;
}

interface Obstacle {
  x: number;
  y: number;
  width: number;
  height: number;
}

export class DonkeyKongGame extends CanvasMinigameBase {
  readonly id = 'donkeykong';
  readonly type = 'donkeykong' as const;

  private playerX = 50;
  private playerY = 350;
  private playerSize = 12;
  private playerVy = 0;
  private isJumping = false;
  private platforms: Platform[] = [];
  private obstacles: Obstacle[] = [];
  private goal = { x: 350, y: 50, size: 20 };

  constructor(config?: any) {
    super({ ...config, name: config?.name ?? 'Donkey Kong' });
  }

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Create platforms on first render
    if (this.platforms.length === 0) {
      this.platforms = [
        { x: 10, y: 350, width: 380 },
        { x: 20, y: 280, width: 360 },
        { x: 30, y: 210, width: 340 },
        { x: 40, y: 140, width: 320 },
        { x: 50, y: 70, width: 300 }
      ];
    }

    // Create moving obstacles if needed
    if (this.obstacles.length < 1 + this.difficulty) {
      const platformIndex = Math.floor(Math.random() * this.platforms.length);
      const platform = this.platforms[platformIndex];
      this.obstacles.push({
        x: platform.x + 10,
        y: platform.y - 20,
        width: 20,
        height: 15
      });
    }

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    // Update player gravity
    if (!this.isJumping) {
      this.playerVy += 0.4;
    }
    this.playerY += this.playerVy;

    // Platform collision
    for (const platform of this.platforms) {
      if (
        this.playerVy >= 0 &&
        this.playerY + this.playerSize >= platform.y &&
        this.playerY + this.playerSize <= platform.y + 10 &&
        this.playerX + this.playerSize > platform.x &&
        this.playerX < platform.x + platform.width
      ) {
        this.playerVy = 0;
        this.playerY = platform.y - this.playerSize;
        this.isJumping = false;
      }
    }

    // Draw platforms
    ctx.fillStyle = '#8b4513';
    for (const platform of this.platforms) {
      ctx.fillRect(platform.x, platform.y, platform.width, 10);
    }

    // Update obstacles
    for (const obs of this.obstacles) {
      obs.x += 2 + this.difficulty * 0.5;
      if (obs.x > width) obs.x = -20;

      // Obstacle collision
      if (
        this.playerX + this.playerSize > obs.x &&
        this.playerX < obs.x + obs.width &&
        this.playerY + this.playerSize > obs.y &&
        this.playerY < obs.y + obs.height
      ) {
        this.endGame();
      }
    }

    // Draw obstacles
    ctx.fillStyle = '#ff6b6b';
    for (const obs of this.obstacles) {
      ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
    }

    // Draw goal
    ctx.fillStyle = '#ffd700';
    ctx.beginPath();
    ctx.arc(this.goal.x, this.goal.y, this.goal.size, 0, Math.PI * 2);
    ctx.fill();

    // Goal collision
    if (
      Math.hypot(this.playerX - this.goal.x, this.playerY - this.goal.y) <
      this.playerSize + this.goal.size
    ) {
      this.incrementScore(500);
      this.endGame();
    }

    // Draw player
    ctx.fillStyle = '#00d4ff';
    ctx.fillRect(this.playerX - this.playerSize, this.playerY - this.playerSize, this.playerSize * 2, this.playerSize * 2);

    // Check fall
    if (this.playerY > height) {
      this.endGame();
    }

    // Draw score
    ctx.fillStyle = '#fff';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${this.getScore()}`, 10, 30);
    ctx.fillText(`Height: ${Math.max(0, Math.floor(400 - this.playerY / 10))}`, 10, 60);
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver) {
      // Move player left/right
      this.playerX = Math.max(this.playerSize, Math.min(x, 400 - this.playerSize));

      // Jump
      if (!this.isJumping && this.playerY >= 330) {
        this.playerVy = -10;
        this.isJumping = true;
      }
    }
  }

  reset(): void {
    super.reset();
    this.playerX = 50;
    this.playerY = 350;
    this.playerVy = 0;
    this.isJumping = false;
    this.platforms = [];
    this.obstacles = [];
  }
}
