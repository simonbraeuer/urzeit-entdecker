import { CanvasMinigameBase } from './canvas-minigame-base';

interface MazeCell {
  x: number;
  y: number;
  walls: { top: boolean; right: boolean; bottom: boolean; left: boolean };
  visited: boolean;
}

export class MazeGame extends CanvasMinigameBase {
  readonly id = 'maze';
  readonly type = 'maze' as const;

  private maze: MazeCell[][] = [];
  private playerX = 1;
  private playerY = 1;
  private goalX = 9;
  private goalY = 9;
  private gridSize = 40;

  constructor(config?: any) {
    super({ ...config, name: config?.name ?? 'Maze' });
    this.generateMaze();
  }

  private generateMaze(): void {
    const width = 10;
    const height = 10;

    // Initialize maze
    this.maze = [];
    for (let y = 0; y < height; y++) {
      this.maze[y] = [];
      for (let x = 0; x < width; x++) {
        this.maze[y][x] = {
          x,
          y,
          walls: { top: true, right: true, bottom: true, left: true },
          visited: false
        };
      }
    }

    // Simple maze generation (recursive backtracking)
    const stack: MazeCell[] = [];
    let current = this.maze[0][0];
    current.visited = true;

    while (stack.length > 0 || !this.maze[9][9].visited) {
      const unvisitedNeighbors: MazeCell[] = [];

      // Check neighbors
      if (current.y > 0 && !this.maze[current.y - 1][current.x].visited) {
        unvisitedNeighbors.push(this.maze[current.y - 1][current.x]);
      }
      if (current.x < 9 && !this.maze[current.y][current.x + 1].visited) {
        unvisitedNeighbors.push(this.maze[current.y][current.x + 1]);
      }
      if (current.y < 9 && !this.maze[current.y + 1][current.x].visited) {
        unvisitedNeighbors.push(this.maze[current.y + 1][current.x]);
      }
      if (current.x > 0 && !this.maze[current.y][current.x - 1].visited) {
        unvisitedNeighbors.push(this.maze[current.y][current.x - 1]);
      }

      if (unvisitedNeighbors.length > 0) {
        const next = unvisitedNeighbors[Math.floor(Math.random() * unvisitedNeighbors.length)];
        stack.push(current);

        // Remove walls
        if (next.y < current.y) {
          current.walls.top = false;
          next.walls.bottom = false;
        } else if (next.x > current.x) {
          current.walls.right = false;
          next.walls.left = false;
        } else if (next.y > current.y) {
          current.walls.bottom = false;
          next.walls.top = false;
        } else {
          current.walls.left = false;
          next.walls.right = false;
        }

        next.visited = true;
        current = next;
      } else if (stack.length > 0) {
        const prev = stack.pop();
        if (prev) current = prev;
      }
    }
  }

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.ticks++;
    this.updateDifficulty();

    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    // Draw maze
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    for (let y = 0; y < 10; y++) {
      for (let x = 0; x < 10; x++) {
        const cell = this.maze[y][x];
        const px = x * this.gridSize + 50;
        const py = y * this.gridSize + 20;

        if (cell.walls.top) {
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px + this.gridSize, py);
          ctx.stroke();
        }
        if (cell.walls.right) {
          ctx.beginPath();
          ctx.moveTo(px + this.gridSize, py);
          ctx.lineTo(px + this.gridSize, py + this.gridSize);
          ctx.stroke();
        }
        if (cell.walls.bottom) {
          ctx.beginPath();
          ctx.moveTo(px, py + this.gridSize);
          ctx.lineTo(px + this.gridSize, py + this.gridSize);
          ctx.stroke();
        }
        if (cell.walls.left) {
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px, py + this.gridSize);
          ctx.stroke();
        }
      }
    }

    // Draw goal
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(
      this.goalX * this.gridSize + 55,
      this.goalY * this.gridSize + 25,
      this.gridSize - 10,
      this.gridSize - 10
    );

    // Draw player
    ctx.fillStyle = '#00d4ff';
    ctx.fillRect(
      this.playerX * this.gridSize + 55,
      this.playerY * this.gridSize + 25,
      this.gridSize - 10,
      this.gridSize - 10
    );

    // Check goal
    if (this.playerX === this.goalX && this.playerY === this.goalY) {
      this.incrementScore(500);
      this.endGame();
    }

    // Draw score
    ctx.fillStyle = '#fff';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${this.getScore()}`, 10, 30);
    ctx.fillText(`Pos: ${this.playerX},${this.playerY}`, 10, 60);
  }

  handleClick(x: number, y: number): void {
    if (!this.isGameOver) {
      const dx = x - (this.playerX * this.gridSize + 70);
      const dy = y - (this.playerY * this.gridSize + 55);

      let newX = this.playerX;
      let newY = this.playerY;

      if (Math.abs(dx) > Math.abs(dy)) {
        newX = dx > 0 ? this.playerX + 1 : this.playerX - 1;
      } else {
        newY = dy > 0 ? this.playerY + 1 : this.playerY - 1;
      }

      // Check bounds and walls
      if (newX >= 0 && newX < 10 && newY >= 0 && newY < 10) {
        const cell = this.maze[this.playerY][this.playerX];
        const wallBlocks = {
          right: newX > this.playerX && cell.walls.right,
          left: newX < this.playerX && cell.walls.left,
          bottom: newY > this.playerY && cell.walls.bottom,
          top: newY < this.playerY && cell.walls.top
        };

        if (!Object.values(wallBlocks).some(v => v)) {
          this.playerX = newX;
          this.playerY = newY;
        }
      }
    }
  }

  reset(): void {
    super.reset();
    this.playerX = 1;
    this.playerY = 1;
    this.generateMaze();
  }
}
