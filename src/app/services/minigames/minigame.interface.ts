export type GameType = 
  | 'click' 
  | 'collect' 
  | 'avoid' 
  | 'boxgun' 
  | 'hunt' 
  | 'splash' 
  | 'dodge' 
  | 'archery' 
  | 'firewell'
  | 'breakout'
  | 'spaceinvaders'
  | 'lunarlander'
  | 'donkeykong'
  | 'asteroids'
  | 'centipede'
  | 'snake'
  | 'tetris'
  | 'frogger'
  | 'galaga'
  | 'maze'
  | 'digdug'
  | 'boulderdash'
  | 'tempest'
  | 'defender'
  | 'joust'
  | 'adventure'
  | 'phoenix';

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
