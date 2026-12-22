import { CanvasMinigameBase } from './canvas-minigame-base';

interface Block {
  x: number;
  y: number;
  width: number;
  height: number;
  hit: boolean;
}

interface Ball {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
}

interface Paddle {
  x: number;
  width: number;
  height: number;
}

export class BreakoutGame extends CanvasMinigameBase {
  readonly id = 'breakout';
  readonly type = 'breakout' as const;

  private blocks: Block[] = [];
  private ball: Ball;
  private paddle: Paddle;

  constructor(config?: any) {
    super({ ...config, name: config?.name ?? 'Breakout' });
    this.ball = { x: 200, y: 280, vx: 2, vy: -4, size: 5 };
    this.paddle = { x: 175, width: 50, height: 8 };
  }

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Create blocks if needed
    if (this.blocks.length === 0) {
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 10; col++) {
          this.blocks.push({
            x: col * 40 + 5,
            y: row * 20 + 20,
            width: 38,
            height: 18,
            hit: false
          });
        }
      }
    }

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    // Draw blocks
    for (const block of this.blocks) {
      if (!block.hit) {
        ctx.fillStyle = '#ff6b6b';
        ctx.fillRect(block.x, block.y, block.width, block.height);
      }
    }

    // Move and draw ball
    this.ball.x += this.ball.vx * this.difficulty;
    this.ball.y += this.ball.vy * this.difficulty;

    // Ball collision with walls
    if (this.ball.x - this.ball.size < 0 || this.ball.x + this.ball.size > width) this.ball.vx *= -1;
    if (this.ball.y - this.ball.size < 0) this.ball.vy *= -1;

    // Ball collision with paddle
    if (
      this.ball.y + this.ball.size > height - 40 &&
      this.ball.x > this.paddle.x &&
      this.ball.x < this.paddle.x + this.paddle.width
    ) {
      this.ball.vy *= -1;
      this.incrementScore(10);
    }

    // Ball collision with blocks
    for (const block of this.blocks) {
      if (!block.hit) {
        if (
          this.ball.x > block.x &&
          this.ball.x < block.x + block.width &&
          this.ball.y > block.y &&
          this.ball.y < block.y + block.height
        ) {
          block.hit = true;
          this.ball.vy *= -1;
          this.incrementScore(100);
        }
      }
    }

    // Draw paddle
    ctx.fillStyle = '#00d4ff';
    ctx.fillRect(this.paddle.x, height - 30, this.paddle.width, this.paddle.height);

    // Draw ball
    ctx.fillStyle = '#ffd700';
    ctx.beginPath();
    ctx.arc(this.ball.x, this.ball.y, this.ball.size, 0, Math.PI * 2);
    ctx.fill();

    // Check lose condition
    if (this.ball.y > height) {
      this.endGame();
    }

    // Check win condition
    if (this.blocks.every(b => b.hit)) {
      this.incrementScore(500);
      this.endGame();
    }

    // Draw score
    ctx.fillStyle = '#fff';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${this.getScore()}`, 10, 30);
    ctx.fillText(`Blocks: ${this.blocks.filter(b => !b.hit).length}`, 10, 60);
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver) {
      this.paddle.x = Math.max(0, Math.min(x - this.paddle.width / 2, 400 - this.paddle.width));
    }
  }

  reset(): void {
    super.reset();
    this.blocks = [];
    this.ball = { x: 200, y: 280, vx: 2, vy: -4, size: 5 };
    this.paddle = { x: 175, width: 50, height: 8 };
  }
}
