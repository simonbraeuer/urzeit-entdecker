import { CanvasMinigameBase } from './canvas-minigame-base';

interface Item {
  x: number;
  y: number;
  size: number;
  found: boolean;
  type: 'relic' | 'artifact' | 'gem';
}

interface Obstacle {
  x: number;
  y: number;
  size: number;
}

export class AdventureGame extends CanvasMinigameBase {
  readonly id = 'adventure';
  readonly type = 'adventure' as const;

  private playerX = 200;
  private playerY = 300;
  private playerSize = 10;
  private items: Item[] = [];
  private obstacles: Obstacle[] = [];
  private cameraX = 0;

  constructor(config?: any) {
    super({ ...config, name: config?.name ?? 'Adventure' });
  }

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Create items
    if (this.items.length < 3 + this.difficulty) {
      const types: ('relic' | 'artifact' | 'gem')[] = ['relic', 'artifact', 'gem'];
      this.items.push({
        x: this.cameraX + Math.random() * 400,
        y: Math.random() * 350 + 20,
        size: 8,
        found: false,
        type: types[Math.floor(Math.random() * types.length)]
      });
    }

    // Create obstacles
    if (this.obstacles.length < 2 + this.difficulty) {
      this.obstacles.push({
        x: this.cameraX + Math.random() * 400,
        y: Math.random() * 350 + 20,
        size: 15
      });
    }

    // Clear canvas
    ctx.fillStyle = '#2d5016';
    ctx.fillRect(0, 0, width, height);

    // Update camera
    this.cameraX = this.playerX - 100;

    // Draw ground
    ctx.fillStyle = '#1a3a0a';
    ctx.fillRect(0, height - 50, width, 50);

    // Draw items
    for (const item of this.items) {
      if (!item.found) {
        ctx.save();
        ctx.translate(item.x - this.cameraX, item.y);

        if (item.type === 'relic') {
          ctx.fillStyle = '#ffd700';
          ctx.fillRect(-item.size, -item.size, item.size * 2, item.size * 2);
        } else if (item.type === 'artifact') {
          ctx.fillStyle = '#ff6b6b';
          ctx.beginPath();
          ctx.arc(0, 0, item.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = '#00ff00';
          ctx.beginPath();
          for (let i = 0; i < 5; i++) {
            const angle = (i / 5) * Math.PI * 2 - Math.PI / 2;
            const x = Math.cos(angle) * item.size;
            const y = Math.sin(angle) * item.size;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.fill();
        }

        ctx.restore();

        // Check collection
        if (
          Math.hypot(this.playerX - item.x, this.playerY - item.y) <
          this.playerSize + item.size
        ) {
          item.found = true;
          this.incrementScore(150);
        }
      }
    }

    // Draw obstacles
    ctx.fillStyle = '#666';
    for (const obs of this.obstacles) {
      ctx.fillRect(obs.x - this.cameraX - obs.size, obs.y - obs.size, obs.size * 2, obs.size * 2);

      // Check collision
      if (
        Math.hypot(this.playerX - obs.x, this.playerY - obs.y) <
        this.playerSize + obs.size
      ) {
        this.endGame();
      }
    }

    // Draw player
    ctx.fillStyle = '#00d4ff';
    ctx.beginPath();
    ctx.arc(this.playerX - this.cameraX, this.playerY, this.playerSize, 0, Math.PI * 2);
    ctx.fill();

    // Draw HUD
    ctx.fillStyle = '#fff';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${this.getScore()}`, 10, 30);
    ctx.fillText(`Items: ${this.items.filter(i => i.found).length}/${this.items.length}`, 10, 60);

    // End when items found
    if (this.items.length > 0 && this.items.every(i => i.found)) {
      this.incrementScore(500);
      this.endGame();
    }

    // Time limit
    if (this.ticks > 900) {
      this.endGame();
    }
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver) {
      this.playerX = Math.max(0, Math.min(x + this.cameraX, 10000));
      this.playerY = Math.max(this.playerSize, Math.min(y, 350));
    }
  }

  reset(): void {
    super.reset();
    this.playerX = 200;
    this.playerY = 300;
    this.cameraX = 0;
    this.items = [];
    this.obstacles = [];
  }
}
