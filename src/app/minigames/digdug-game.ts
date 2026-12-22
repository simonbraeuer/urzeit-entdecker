import { CanvasMinigameBase } from './canvas-minigame-base';

interface Rock {
  x: number;
  y: number;
  size: number;
  falling: boolean;
}

export class DigDugGame extends CanvasMinigameBase {
  readonly id = 'digdug';
  readonly type = 'digdug' as const;

  private playerX = 200;
  private playerY = 350;
  private rocks: Rock[] = [];
  private digTrail: Array<{ x: number; y: number }> = [];

  constructor(config?: any) {
    super({ ...config, name: config?.name ?? 'Dig Dug' });
  }

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Create rocks
    if (this.rocks.length < 3 + this.difficulty) {
      this.rocks.push({
        x: Math.random() * 300 + 50,
        y: 50 + Math.random() * 150,
        size: 12,
        falling: false
      });
    }

    // Clear canvas
    ctx.fillStyle = '#8b6f47';
    ctx.fillRect(0, 0, width, height);

    // Draw soil/background
    ctx.fillStyle = '#a0826d';
    for (let i = 0; i < 20; i++) {
      for (let j = 0; j < 20; j++) {
        if (Math.random() > 0.3) {
          ctx.fillRect(i * 20, j * 20, 18, 18);
        }
      }
    }

    // Draw dig trail
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 1;
    for (const point of this.digTrail) {
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.fillRect(point.x - 10, point.y - 10, 20, 20);
    }

    // Update and draw rocks
    for (const rock of this.rocks) {
      if (rock.falling) {
        rock.y += 2 + this.difficulty * 0.5;
      }

      ctx.fillStyle = '#666';
      ctx.beginPath();
      ctx.arc(rock.x, rock.y, rock.size, 0, Math.PI * 2);
      ctx.fill();

      // Check if rock hit player
      if (
        Math.hypot(rock.x - this.playerX, rock.y - this.playerY) <
        rock.size + 10
      ) {
        this.endGame();
      }

      // Check if rock off screen
      if (rock.y > height) {
        rock.y = -20;
        rock.falling = false;
      }
    }

    // Draw player
    ctx.fillStyle = '#ff6b6b';
    ctx.beginPath();
    ctx.arc(this.playerX, this.playerY, 10, 0, Math.PI * 2);
    ctx.fill();

    // Draw score
    ctx.fillStyle = '#fff';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${this.getScore()}`, 10, 30);
    ctx.fillText(`Rocks: ${this.rocks.length}`, 10, 60);

    // End after time
    if (this.ticks > 600) {
      this.endGame();
    }
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver) {
      // Move player
      this.playerX = Math.max(10, Math.min(x, 390));
      this.playerY = Math.max(10, Math.min(y, 390));

      // Add dig trail
      this.digTrail.push({ x: this.playerX, y: this.playerY });
      if (this.digTrail.length > 10) this.digTrail.shift();

      // Dig rocks
      for (const rock of this.rocks) {
        if (
          Math.hypot(rock.x - x, rock.y - y) <
          rock.size + 20
        ) {
          rock.falling = true;
          this.incrementScore(100);
        }
      }
    }
  }

  reset(): void {
    super.reset();
    this.playerX = 200;
    this.playerY = 350;
    this.rocks = [];
    this.digTrail = [];
  }
}
