import { CanvasMinigameBase } from './canvas-minigame-base';

interface CollectItem {
  x: number;
  y: number;
  size: number;
  collected: boolean;
}

export class CollectGame extends CanvasMinigameBase {
  readonly id = 'collect';
  readonly type = 'collect' as const;

  private items: CollectItem[] = [];
  private playerX = 50;
  private playerY = 50;
  private playerSize = 15;

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Create items if needed
    if (this.items.length === 0) {
      for (let i = 0; i < 3 + this.difficulty; i++) {
        this.items.push({
          x: Math.random() * (width - 40) + 20,
          y: Math.random() * (height - 40) + 20,
          size: 8,
          collected: false
        });
      }
    }

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    // Draw player
    ctx.fillStyle = '#00d4ff';
    ctx.beginPath();
    ctx.arc(this.playerX, this.playerY, this.playerSize, 0, Math.PI * 2);
    ctx.fill();

    // Draw items
    ctx.fillStyle = '#ffd700';
    for (const item of this.items) {
      if (!item.collected) {
        ctx.beginPath();
        ctx.arc(item.x, item.y, item.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Check collisions
    for (const item of this.items) {
      if (!item.collected) {
        const dist = Math.hypot(this.playerX - item.x, this.playerY - item.y);
        if (dist < this.playerSize + item.size) {
          item.collected = true;
          this.incrementScore(10);
        }
      }
    }

    // Check win condition
    if (this.items.every(item => item.collected)) {
      this.endGame();
    }

    // Draw score
    ctx.fillStyle = '#fff';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${this.getScore()}`, 10, 30);
    ctx.fillText(`Collected: ${this.items.filter(i => i.collected).length}/${this.items.length}`, 10, 60);
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver) {
      this.playerX = Math.max(this.playerSize, Math.min(x, 400 - this.playerSize));
      this.playerY = Math.max(this.playerSize, Math.min(y, 300 - this.playerSize));
    }
  }

  reset(): void {
    super.reset();
    this.items = [];
    this.playerX = 50;
    this.playerY = 50;
  }
}
