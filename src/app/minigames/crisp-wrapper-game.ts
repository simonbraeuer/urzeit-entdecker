import { IMinigame, GameType } from '../services/minigames/minigame.interface';

export interface CrispGameConfig {
  name?: string;
  viewSize?: number;
}

export abstract class CrispWrapperGame implements IMinigame {
  abstract readonly id: string;
  abstract readonly type: GameType;
  readonly name: string;
  
  protected score = 0;
  protected isGameOver = false;
  protected ticks = 0;
  protected difficulty = 1;

  constructor(config?: CrispGameConfig) {
    this.name = config?.name ?? 'Crisp Game';
  }

  abstract render(ctx: CanvasRenderingContext2D, width: number, height: number): void;
  abstract handleClick(x: number, y: number): void;

  reset(): void {
    this.score = 0;
    this.isGameOver = false;
    this.ticks = 0;
    this.difficulty = 1;
  }

  getScore(): number {
    return Math.floor(this.score);
  }

  isComplete(): boolean {
    return this.isGameOver;
  }

  protected incrementScore(points: number): void {
    this.score += points;
  }

  protected endGame(): void {
    this.isGameOver = true;
  }

  protected updateDifficulty(): void {
    this.difficulty = 1 + Math.floor(this.ticks / 3600);
  }
}
