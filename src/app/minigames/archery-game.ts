import { CanvasMinigameBase } from './canvas-minigame-base';

interface Target {
  x: number;
  y: number;
  size: number;
  hit: boolean;
}

export class ArcheryGame extends CanvasMinigameBase {
  readonly id = 'archery';
  readonly type = 'archery' as const;

  private targets: Target[] = [];
  private initialTargetCount = 2;

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Create initial targets only once
    if (this.targets.length === 0) {
      this.initialTargetCount = 2 + this.difficulty;
      for (let i = 0; i < this.initialTargetCount; i++) {
        this.targets.push({
          x: Math.random() * (width - 50) + 25,
          y: Math.random() * (height - 50) + 25,
          size: 20,
          hit: false
        });
      }
    }

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    // Draw targets
    for (const target of this.targets) {
      if (!target.hit) {
        ctx.strokeStyle = '#ff6b6b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(target.x, target.y, target.size, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#ff6b6b';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(target.x, target.y, target.size / 2, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#ff6b6b';
        ctx.beginPath();
        ctx.arc(target.x, target.y, target.size / 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Count remaining targets
    const remaining = this.targets.filter(t => !t.hit).length;

    // Check win condition
    if (remaining === 0 && this.ticks > 30) {
      this.endGame();
    }

    // Draw score
    ctx.fillStyle = '#fff';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${this.getScore()}`, 10, 30);
    ctx.fillText(`Targets Left: ${remaining}`, 10, 60);
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver) {
      for (const target of this.targets) {
        if (!target.hit) {
          const dist = Math.hypot(target.x - x, target.y - y);
          if (dist < target.size + 5) {
            target.hit = true;
            this.incrementScore(100);
            break;
          }
        }
      }
    }
  }

  reset(): void {
    super.reset();
    this.targets = [];
    this.initialTargetCount = 2;
  }
}