export type GameType = 'click' | 'tapping' | 'collect' | 'avoid' | 'boxgun' | 'hunt' | 'splash' | 'dodge' | 'archery' | 'firewell';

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
