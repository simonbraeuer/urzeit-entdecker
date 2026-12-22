import { IMinigame, GameType } from '../services/minigames/minigame.interface';

declare const g: any;

export interface CrispGameConfig {
  name?: string;
  viewSize?: number;
}

export abstract class CrispWrapperGame implements IMinigame {
  abstract readonly id: string;
  abstract readonly type: GameType;
  readonly name: string;
  
  protected game: any;
  protected canvas: HTMLCanvasElement | null = null;
  protected isRunning = false;

  constructor(config?: CrispGameConfig) {
    this.name = config?.name ?? 'Crisp Game';
    this.game = this.createGame();
  }

  protected abstract createGame(): any;
  protected abstract initializeGame(): void;

  render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    if (!this.canvas) {
      this.canvas = document.createElement('canvas');
      this.canvas.width = width;
      this.canvas.height = height;
      this.initializeGame();
      this.isRunning = true;
    }

    if (this.canvas.width !== width || this.canvas.height !== height) {
      this.canvas.width = width;
      this.canvas.height = height;
    }

    const tempCtx = this.canvas.getContext('2d');
    if (tempCtx && this.isRunning) {
      this.game.update();
      this.game.draw(tempCtx);

      ctx.drawImage(this.canvas, 0, 0);
    }
  }

  handleClick(x: number, y: number): void {
    if (this.isRunning && this.game.pointerX !== undefined) {
      this.game.pointerX = x;
      this.game.pointerY = y;
      this.game.isPressed = true;
    }
  }

  reset(): void {
    this.isRunning = false;
    this.canvas = null;
    if (this.game && this.game.reset) {
      this.game.reset();
    }
  }

  getScore(): number {
    return this.game && this.game.score ? Math.floor(this.game.score) : 0;
  }

  isComplete(): boolean {
    return this.game && this.game.isGameOver ? true : false;
  }
}
