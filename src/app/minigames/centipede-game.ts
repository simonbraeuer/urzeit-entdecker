import { CanvasMinigameBase } from './canvas-minigame-base';

interface Segment {
  x: number;
  y: number;
  size: number;
}

export class CentipedeGame extends CanvasMinigameBase {
  readonly id = 'centipede';
  readonly type = 'centipede' as const;

  private centipede: Segment[] = [];
  private playerX = 200;
  private playerY = 350;
  private playerSize = 10;

  constructor(config?: any) {
    super({ ...config, name: config?.name ?? 'Centipede' });
  }

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Create centipede on first render
    if (this.centipede.length === 0) {
      for (let i = 0; i < 5 + this.difficulty; i++) {
        this.centipede.push({
          x: 10 + i * 20,
          y: 50,
          size: 8
        });
      }
    }

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    // Update centipede
    if (this.ticks % 10 === 0) {
      // Move first segment
      if (this.centipede.length > 0) {
        const head = this.centipede[0];
        head.x += 2;

        // Turn at walls
        if (head.x < 0 || head.x > width - 20) {
          head.x = Math.max(0, Math.min(head.x, width - 20));
          for (const seg of this.centipede) {
            seg.y += 20;
          }
        }

        // Move other segments to follow
        for (let i = this.centipede.length - 1; i > 0; i--) {
          this.centipede[i].x = this.centipede[i - 1].x;
          this.centipede[i].y = this.centipede[i - 1].y;
        }
      }
    }

    // Draw centipede
    for (let i = 0; i < this.centipede.length; i++) {
      const seg = this.centipede[i];
      ctx.fillStyle = i === 0 ? '#ff0000' : '#ff6b6b';
      ctx.beginPath();
      ctx.arc(seg.x, seg.y, seg.size, 0, Math.PI * 2);
      ctx.fill();

      // Collision with player
      if (
        Math.hypot(seg.x - this.playerX, seg.y - this.playerY) <
        seg.size + this.playerSize
      ) {
        this.endGame();
      }
    }

    // Draw player
    ctx.fillStyle = '#00d4ff';
    ctx.fillRect(this.playerX - this.playerSize, this.playerY - this.playerSize, this.playerSize * 2, this.playerSize * 2);

    // Draw score
    ctx.fillStyle = '#fff';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${this.getScore()}`, 10, 30);
    ctx.fillText(`Segments: ${this.centipede.length}`, 10, 60);

    // End after time
    if (this.ticks > 600) {
      this.endGame();
    }
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver) {
      // Move player
      this.playerX = Math.max(this.playerSize, Math.min(x, 400 - this.playerSize));
      this.playerY = Math.max(this.playerSize, Math.min(y, 400 - this.playerSize));

      // Shoot: check collision
      for (let i = 0; i < this.centipede.length; i++) {
        const seg = this.centipede[i];
        if (
          Math.hypot(seg.x - x, seg.y - y) < seg.size + 15
        ) {
          this.centipede.splice(i, 1);
          this.incrementScore(100);
        }
      }
    }
  }

  reset(): void {
    super.reset();
    this.playerX = 200;
    this.playerY = 350;
    this.centipede = [];
  }
}
