import { CanvasMinigameBase } from './canvas-minigame-base';

interface Bubble {
  x: number;
  y: number;
  size: number;
  popped: boolean;
}

export class SplashGame extends CanvasMinigameBase {
  readonly id = 'splash';
  readonly type = 'splash' as const;

  private bubbles: Bubble[] = [];

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Create bubbles if needed
    if (this.bubbles.length < 3 + Math.floor(this.difficulty * 1.5)) {
      this.bubbles.push({
        x: Math.random() * (width - 20) + 10,
        y: Math.random() * (height - 20) + 10,
        size: 15 - this.difficulty * 2,
        popped: false
      });
    }

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    // Draw bubbles
    ctx.strokeStyle = '#00d4ff';
    ctx.lineWidth = 2;
    for (const bubble of this.bubbles) {
      if (!bubble.popped) {
        ctx.globalAlpha = 0.8;
        ctx.beginPath();
        ctx.arc(bubble.x, bubble.y, bubble.size, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }

    // Remove popped bubbles
    this.bubbles = this.bubbles.filter(b => !b.popped);

    if (this.bubbles.length === 0 && this.ticks > 30) {
      this.endGame();
    }

    // Draw score
    ctx.fillStyle = '#fff';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${this.getScore()}`, 10, 30);
    ctx.fillText(`Bubbles Left: ${this.bubbles.length}`, 10, 60);
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver) {
      for (const bubble of this.bubbles) {
        if (!bubble.popped) {
          const dist = Math.hypot(bubble.x - x, bubble.y - y);
          if (dist < bubble.size + 10) {
            bubble.popped = true;
            this.incrementScore(30);
            break;
          }
        }
      }
    }
  }

  reset(): void {
    super.reset();
    this.bubbles = [];
  }
}