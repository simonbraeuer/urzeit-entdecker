import { Injectable } from '@angular/core';
import { IMinigame } from './minigame.interface';

@Injectable({
  providedIn: 'root'
})
export class MinigameManager {
  private currentGame: IMinigame | null = null;

  /**
   * Start a minigame by passing an IMinigame instance
   */
  start(game: IMinigame): boolean {
    if (!game) return false;
    
    this.currentGame = game;
    this.currentGame.reset();
    return true;
  }

  render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    if (!this.currentGame) return;
    this.currentGame.render(ctx, width, height);
  }

  handleClick(x: number, y: number): void {
    if (!this.currentGame) return;
    this.currentGame.handleClick(x, y);
  }

  getScore(): number {
    if (!this.currentGame) return 0;
    return this.currentGame.getScore();
  }

  isComplete(): boolean {
    if (!this.currentGame) return false;
    return this.currentGame.isComplete();
  }

  getCurrentGame(): IMinigame | null {
    return this.currentGame;
  }

  reset(): void {
    if (this.currentGame) {
      this.currentGame.reset();
    }
  }
}
