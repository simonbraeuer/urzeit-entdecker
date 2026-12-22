import { IMinigame } from '../services/minigames/minigame.interface';

export interface TappingGameConfig {
  sequenceLength?: number;
  scorePerTap?: number;
}

export class TappingGame implements IMinigame {
  readonly id = 'tapping';
  readonly name: string;
  readonly type = 'tapping' as const;
  
  private score = 0;
  private tapCount = 0;
  private sequenceLength: number;
  private scorePerTap: number;

  constructor(config?: TappingGameConfig & { name?: string }) {
    this.name = config?.name ?? 'Tapping Game';
    this.sequenceLength = config?.sequenceLength ?? 8;
    this.scorePerTap = config?.scorePerTap ?? 15;
  }

  render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    ctx.clearRect(0, 0, width, height);
    
    // Draw background
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, width, height);
    
    // Draw boxes (responsive)
    const boxSize = Math.min(width, height) * 0.15;
    const spacing = Math.min(width, height) * 0.05;
    const cols = 2;
    const startX = (width - (cols * (boxSize + spacing) - spacing)) / 2;
    const startY = height * 0.2;
    
    for (let i = 0; i < 4; i++) {
      const x = startX + (i % cols) * (boxSize + spacing);
      const y = startY + Math.floor(i / cols) * (boxSize + spacing);
      
      ctx.fillStyle = i < this.tapCount ? '#10b981' : '#6b7280';
      ctx.fillRect(x, y, boxSize, boxSize);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, boxSize, boxSize);
    }
    
    // Draw score
    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${Math.max(20, width * 0.06)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(`Taps: ${this.tapCount} / ${this.sequenceLength}`, width / 2, height - 30);
  }

  handleClick(x: number, y: number): void {
    if (this.tapCount < this.sequenceLength) {
      this.tapCount++;
      this.score = this.tapCount * this.scorePerTap;
    }
  }

  reset(): void {
    this.score = 0;
    this.tapCount = 0;
  }

  getScore(): number {
    return this.score;
  }

  isComplete(): boolean {
    return this.tapCount >= this.sequenceLength;
  }
}
