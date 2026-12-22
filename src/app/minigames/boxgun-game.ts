import { CanvasMinigameBase } from './canvas-minigame-base';

interface Box {
  x: number;
  y: number;
  size: number;
  hit: boolean;
}

export class BoxgunGame extends CanvasMinigameBase {
  readonly id = 'boxgun';
  readonly type = 'boxgun' as const;

  private boxes: Box[] = [];
  private lastShotTime = 0;

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Create boxes if needed
    if (this.boxes.length < 1 + Math.floor(this.difficulty * 0.5)) {
      this.boxes.push({
        x: Math.random() * (width - 40) + 20,
        y: Math.random() * (height - 40) + 20,
        size: 20,
        hit: false
      });
    }

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    // Draw boxes
    ctx.fillStyle = '#ff6b6b';
    for (const box of this.boxes) {
      ctx.globalAlpha = box.hit ? 0.3 : 1;
      ctx.fillRect(box.x - box.size, box.y - box.size, box.size * 2, box.size * 2);
      ctx.globalAlpha = 1;
    }

    // Remove hit boxes
    this.boxes = this.boxes.filter(box => !box.hit);

    if (this.boxes.length === 0 && this.ticks > 30) {
      this.endGame();
    }

    // Draw score
    ctx.fillStyle = '#fff';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${this.getScore()}`, 10, 30);
    ctx.fillText(`Boxes Left: ${this.boxes.length}`, 10, 60);
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver) {
      const now = this.ticks;
      if (now - this.lastShotTime > 5) {
        for (const box of this.boxes) {
          const dist = Math.hypot(box.x - x, box.y - y);
          if (dist < box.size + 10) {
            box.hit = true;
            this.incrementScore(50);
            this.lastShotTime = now;
            break;
          }
        }
      }
    }
  }

  reset(): void {
    super.reset();
    this.boxes = [];
    this.lastShotTime = 0;
  }
}