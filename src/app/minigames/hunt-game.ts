import { CanvasMinigameBase } from './canvas-minigame-base';

interface Prey {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  caught: boolean;
}

export class HuntGame extends CanvasMinigameBase {
  readonly id = 'hunt';
  readonly type = 'hunt' as const;

  private preys: Prey[] = [];
  private timeLimit = 300;

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Create preys if needed
    if (this.preys.length < 2 + this.difficulty) {
      this.preys.push({
        x: Math.random() * (width - 20) + 10,
        y: Math.random() * (height - 20) + 10,
        size: 8,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        caught: false
      });
    }

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    // Move and draw preys
    for (const prey of this.preys) {
      if (!prey.caught) {
        prey.x += prey.vx;
        prey.y += prey.vy;

        // Bounce
        if (prey.x < prey.size || prey.x > width - prey.size) prey.vx *= -1;
        if (prey.y < prey.size || prey.y > height - prey.size) prey.vy *= -1;

        prey.x = Math.max(prey.size, Math.min(prey.x, width - prey.size));
        prey.y = Math.max(prey.size, Math.min(prey.y, height - prey.size));

        ctx.fillStyle = '#90EE90';
        ctx.beginPath();
        ctx.arc(prey.x, prey.y, prey.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Check win condition
    const caught = this.preys.filter(p => p.caught).length;
    if (caught === this.preys.length && this.preys.length > 0) {
      this.endGame();
    }

    // Check time limit
    if (this.ticks > this.timeLimit) {
      this.endGame();
    }

    // Draw score
    ctx.fillStyle = '#fff';
    ctx.font = '20px Arial';
    ctx.fillText(`Caught: ${caught}/${this.preys.length}`, 10, 30);
    ctx.fillText(`Time: ${Math.max(0, Math.floor((this.timeLimit - this.ticks) / 60))}s`, 10, 60);
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver) {
      for (const prey of this.preys) {
        if (!prey.caught) {
          const dist = Math.hypot(prey.x - x, prey.y - y);
          if (dist < prey.size + 15) {
            prey.caught = true;
            this.incrementScore(100);
            break;
          }
        }
      }
    }
  }

  reset(): void {
    super.reset();
    this.preys = [];
  }
}