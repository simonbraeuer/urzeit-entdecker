import { CanvasMinigameBase } from './canvas-minigame-base';

interface Block {
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  shape: 'I' | 'O' | 'T' | 'S' | 'Z' | 'J' | 'L';
}

interface GridCell {
  filled: boolean;
}

export class TetrisGame extends CanvasMinigameBase {
  readonly id = 'tetris';
  readonly type = 'tetris' as const;

  private grid: GridCell[][] = [];
  private currentBlock: Block | null = null;
  private gridWidth = 10;
  private gridHeight = 20;
  private cellSize = 20;
  private dropCounter = 0;

  constructor(config?: any) {
    super({ ...config, name: config?.name ?? 'Tetris' });
    this.initGrid();
  }

  private initGrid(): void {
    this.grid = [];
    for (let y = 0; y < this.gridHeight; y++) {
      this.grid[y] = [];
      for (let x = 0; x < this.gridWidth; x++) {
        this.grid[y][x] = { filled: false };
      }
    }
  }

  private spawnBlock(): void {
    const shapes: ('I' | 'O' | 'T' | 'S' | 'Z' | 'J' | 'L')[] = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];
    this.currentBlock = {
      x: 3,
      y: 0,
      width: 20,
      height: 20,
      rotation: 0,
      shape: shapes[Math.floor(Math.random() * shapes.length)]
    };
  }

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Create first block
    if (!this.currentBlock) {
      this.spawnBlock();
    }

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    // Update drop
    this.dropCounter++;
    if (this.dropCounter > Math.max(10, 30 - this.difficulty * 2)) {
      if (this.currentBlock) {
        this.currentBlock.y++;
      }
      this.dropCounter = 0;
    }

    // Draw grid background
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1;
    for (let y = 0; y < this.gridHeight; y++) {
      for (let x = 0; x < this.gridWidth; x++) {
        const px = x * this.cellSize + 50;
        const py = y * this.cellSize + 20;
        ctx.strokeRect(px, py, this.cellSize, this.cellSize);
        if (this.grid[y][x].filled) {
          ctx.fillStyle = '#ffd700';
          ctx.fillRect(px + 1, py + 1, this.cellSize - 2, this.cellSize - 2);
        }
      }
    }

    // Draw current block
    if (this.currentBlock) {
      ctx.fillStyle = '#00d4ff';
      for (let i = 0; i < 4; i++) {
        const px = (this.currentBlock.x + i) * this.cellSize + 50;
        const py = this.currentBlock.y * this.cellSize + 20;
        ctx.fillRect(px + 1, py + 1, this.cellSize - 2, this.cellSize - 2);
      }

      // Check collision/landing
      if (this.currentBlock.y >= this.gridHeight - 1) {
        // Land block
        for (let i = 0; i < 4; i++) {
          this.grid[this.currentBlock.y][this.currentBlock.x + i].filled = true;
        }
        this.currentBlock = null;
        this.spawnBlock();

        // Check line clears
        for (let y = this.gridHeight - 1; y >= 0; y--) {
          let fullLine = true;
          for (let x = 0; x < this.gridWidth; x++) {
            if (!this.grid[y][x].filled) {
              fullLine = false;
              break;
            }
          }
          if (fullLine) {
            this.incrementScore(100);
            this.grid.splice(y, 1);
            this.grid.unshift(
              Array(this.gridWidth)
                .fill(null)
                .map(() => ({ filled: false }))
            );
          }
        }
      }
    }

    // Draw score
    ctx.fillStyle = '#fff';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${this.getScore()}`, 250, 30);

    // Check if should end
    if (this.ticks > 1200) {
      this.endGame();
    }
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver && this.currentBlock) {
      // Rotate block
      this.currentBlock.rotation = (this.currentBlock.rotation + 1) % 4;
    }
  }

  reset(): void {
    super.reset();
    this.initGrid();
    this.currentBlock = null;
    this.dropCounter = 0;
  }
}
