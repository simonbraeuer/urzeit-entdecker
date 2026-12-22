import { IMinigame } from '../services/minigames/minigame.interface';

export interface ClickGameConfig {
  targetClicks?: number;
  scorePerClick?: number;
}

export class ClickGame implements IMinigame {
  readonly id = 'click';
  readonly name: string;
  readonly type = 'click' as const;
  
  private score = 0;
  private clickCount = 0;
  private targetClicks: number;
  private scorePerClick: number;

  constructor(config?: ClickGameConfig & { name?: string }) {
    this.name = config?.name ?? 'Click Game';
    this.targetClicks = config?.targetClicks ?? 10;
    this.scorePerClick = config?.scorePerClick ?? 10;
  }

  protected update(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    ctx.clearRect(0, 0, width, height);
    
    // Draw background
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, width, height);
    
    // Draw progress bar
    ctx.fillStyle = '#10b981';
    const progressWidth = (this.clickCount / this.targetClicks) * (width - 20);
    ctx.fillRect(10, 20, progressWidth, 30);
    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 20, width - 20, 30);
    
    // Draw click target (centered)
    const targetX = width / 2;
    const targetY = height / 2;
    const targetRadius = Math.min(width, height) * 0.1;
    
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(targetX, targetY, targetRadius, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw instruction text
    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${Math.max(16, width * 0.05)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(`Klicks: ${this.clickCount} / ${this.targetClicks}`, width / 2, height - 20);
    
    ctx.font = `${Math.max(32, width * 0.1)}px Arial`;
    ctx.fillText('👆', targetX, targetY + Math.max(16, width * 0.05));
  }

  handleClick(x: number, y: number): void {
    this.clickCount++;
    this.score = this.clickCount * this.scorePerClick;
  }

  reset(): void {
    this.score = 0;
    this.clickCount = 0;
  }

  getScore(): number {
    return this.score;
  }

  isComplete(): boolean {
    return this.clickCount >= this.targetClicks;
  }
}
