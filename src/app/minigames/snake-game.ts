import { CanvasMinigameBase } from './canvas-minigame-base';

interface Segment {
  x: number;
  y: number;
}

export class SnakeGame extends CanvasMinigameBase {
  readonly id = 'snake';
  readonly type = 'snake' as const;

  private snake: Segment[] = [{ x: 10, y: 10 }];
  private food = { x: 15, y: 15 };
  private direction = { x: 1, y: 0 };
  private nextDirection = { x: 1, y: 0 };
  private gridSize = 20;

  constructor(config?: any) {
    super({ ...config, name: config?.name ?? 'Snake' });
  }

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Update direction
    this.direction = { ...this.nextDirection };

    // Move snake
    if (this.ticks % Math.max(3, Math.floor(10 - this.difficulty)) === 0) {
      const head = this.snake[this.snake.length - 1];
      const newHead = {
        x: head.x + this.direction.x,
        y: head.y + this.direction.y
      };

      // Wrap around
      newHead.x = (newHead.x + 20) % 20;
      newHead.y = (newHead.y + 20) % 20;

      // Check self collision
      for (const segment of this.snake) {
        if (segment.x === newHead.x && segment.y === newHead.y) {
          this.endGame();
          return;
        }
      }

      this.snake.push(newHead);

      // Check food collision
      if (newHead.x === this.food.x && newHead.y === this.food.y) {
        this.incrementScore(100);
        this.food = {
          x: Math.floor(Math.random() * 20),
          y: Math.floor(Math.random() * 20)
        };
      } else {
        this.snake.shift();
      }
    }

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    // Draw grid
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= 20; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 20, 0);
      ctx.lineTo(i * 20, height);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i * 20);
      ctx.lineTo(width, i * 20);
      ctx.stroke();
    }

    // Draw food
    ctx.fillStyle = '#ff6b6b';
    ctx.fillRect(this.food.x * 20 + 2, this.food.y * 20 + 2, 16, 16);

    // Draw snake
    for (let i = 0; i < this.snake.length; i++) {
      const segment = this.snake[i];
      const isHead = i === this.snake.length - 1;
      ctx.fillStyle = isHead ? '#00ff00' : '#00d4ff';
      ctx.fillRect(segment.x * 20 + 1, segment.y * 20 + 1, 18, 18);
    }

    // Draw score
    ctx.fillStyle = '#fff';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${this.getScore()}`, 10, 30);
    ctx.fillText(`Length: ${this.snake.length}`, 10, 60);
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver) {
      const head = this.snake[this.snake.length - 1];
      const dy = y - head.y * this.gridSize;
      const dx = x - head.x * this.gridSize;

      if (Math.abs(dx) > Math.abs(dy)) {
        this.nextDirection = dx > 0 ? { x: 1, y: 0 } : { x: -1, y: 0 };
      } else {
        this.nextDirection = dy > 0 ? { x: 0, y: 1 } : { x: 0, y: -1 };
      }
    }
  }

  reset(): void {
    super.reset();
    this.snake = [{ x: 10, y: 10 }];
    this.food = { x: 15, y: 15 };
    this.direction = { x: 1, y: 0 };
    this.nextDirection = { x: 1, y: 0 };
  }
}
