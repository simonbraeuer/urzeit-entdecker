export type GameType = 'click' | 'tapping';

export interface IMinigame {
  readonly id: string;
  readonly name: string;
  readonly type: GameType;
  
  render(ctx: CanvasRenderingContext2D, width: number, height: number): void;
  handleClick(x: number, y: number): void;
  reset(): void;
  getScore(): number;
  isComplete(): boolean;
}
