import { CrispWrapperGame } from './crisp-wrapper-game';

interface Target {
  x: number;
  y: number;
  size: number;
  hit: boolean;
}

export class ArcheryGame extends CrispWrapperGame {
  readonly id = 'archery';
  readonly type = 'archery' as const;

  private targets: Target[] = [];

  render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Create targets if needed
    if (this.targets.length < 2 + this.difficulty) {
      this.targets.push({
        x: Math.random() * (width - 50) + 25,
        y: Math.random() * (height - 50) + 25,
        size: 20,
        hit: false
      });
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

    // Remove hit targets
    this.targets = this.targets.filter(t => !t.hit);

    if (this.targets.length === 0 && this.ticks > 30) {
      this.endGame();
    }

    // Draw score
    ctx.fillStyle = '#fff';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${this.getScore()}`, 10, 30);
    ctx.fillText(`Targets Left: ${this.targets.length}`, 10, 60);
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver) {
      for (const target of this.targets) {
        if (!target.hit) {
          const dist = Math.hypot(target.x - x, target.y - y);
          if (dist < target.size) {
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
  }
}