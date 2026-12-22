import { CanvasMinigameBase } from './canvas-minigame-base';

interface Frog {
  x: number;
  y: number;
  size: number;
}

interface Car {
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
  direction: number;
}

export class FroggerGame extends CanvasMinigameBase {
  readonly id = 'frogger';
  readonly type = 'frogger' as const;

  private frog: Frog = { x: 200, y: 350, size: 10 };
  private cars: Car[] = [];
  private goal = { x: 200, y: 30, size: 15 };

  constructor(config?: any) {
    super({ ...config, name: config?.name ?? 'Frogger' });
  }

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Create cars
    if (this.cars.length < 2 + this.difficulty) {
      const lane = Math.floor(Math.random() * 5);
      this.cars.push({
        x: Math.random() * width,
        y: 100 + lane * 50,
        width: 40,
        height: 25,
        speed: 1 + Math.random() + this.difficulty * 0.5,
        direction: Math.random() > 0.5 ? 1 : -1
      });
    }

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    // Draw goal area
    ctx.fillStyle = '#00ff00';
    ctx.fillRect(0, 0, width, 50);
    ctx.fillStyle = '#fff';
    ctx.font = '14px Arial';
    ctx.fillText('GOAL', width / 2 - 20, 30);

    // Draw lanes
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1;
    for (let i = 0; i < 6; i++) {
      ctx.setLineDash([10, 10]);
      ctx.beginPath();
      ctx.moveTo(0, 100 + i * 50);
      ctx.lineTo(width, 100 + i * 50);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Draw safety zone
    ctx.fillStyle = '#666';
    ctx.fillRect(0, 350, width, 50);

    // Update and draw cars
    for (const car of this.cars) {
      car.x += car.speed * car.direction;

      // Wrap around
      if (car.x > width) car.x = -car.width;
      if (car.x < -car.width) car.x = width;

      ctx.fillStyle = '#ff6b6b';
      ctx.fillRect(car.x, car.y, car.width, car.height);

      // Collision
      if (
        this.frog.x + this.frog.size > car.x &&
        this.frog.x - this.frog.size < car.x + car.width &&
        this.frog.y + this.frog.size > car.y &&
        this.frog.y - this.frog.size < car.y + car.height
      ) {
        this.endGame();
      }
    }

    // Draw goal
    ctx.fillStyle = '#ffd700';
    ctx.beginPath();
    ctx.arc(this.goal.x, this.goal.y, this.goal.size, 0, Math.PI * 2);
    ctx.fill();

    // Goal collision
    if (
      Math.hypot(this.frog.x - this.goal.x, this.frog.y - this.goal.y) <
      this.frog.size + this.goal.size
    ) {
      this.incrementScore(500);
      this.endGame();
    }

    // Draw frog
    ctx.fillStyle = '#00d4ff';
    ctx.beginPath();
    ctx.arc(this.frog.x, this.frog.y, this.frog.size, 0, Math.PI * 2);
    ctx.fill();

    // Draw score
    ctx.fillStyle = '#fff';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${this.getScore()}`, 10, 30);

    // Check bounds
    if (this.frog.y < 0 || this.frog.x < 0 || this.frog.x > width) {
      this.endGame();
    }
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver) {
      // Move frog toward click
      const dx = x - this.frog.x;
      const dy = y - this.frog.y;

      if (Math.abs(dx) > Math.abs(dy)) {
        this.frog.x += dx > 0 ? 20 : -20;
      } else {
        this.frog.y += dy > 0 ? 20 : -20;
      }

      this.frog.x = Math.max(0, Math.min(this.frog.x, 400));
      this.frog.y = Math.max(0, Math.min(this.frog.y, 400));
    }
  }

  reset(): void {
    super.reset();
    this.frog = { x: 200, y: 350, size: 10 };
    this.cars = [];
  }
}
