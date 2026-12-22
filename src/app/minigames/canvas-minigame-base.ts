import { IMinigame, GameType } from '../services/minigames/minigame.interface';

export type GameState = 'ready' | 'playing' | 'paused' | 'gameOver' | 'completed';

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

export interface CanvasMinigameConfig {
  name?: string;
  viewSize?: number;
  enableParticles?: boolean;
  enableCombo?: boolean;
  enableSound?: boolean;
}

export abstract class CanvasMinigameBase implements IMinigame {
  abstract readonly id: string;
  abstract readonly type: GameType;
  readonly name: string;
  
  protected score = 0;
  protected isGameOver = false;
  protected ticks = 0;
  protected difficulty = 1;
  protected gameState: GameState = 'ready';
  protected level = 1;
  protected combo = 0;
  protected maxCombo = 0;
  protected highScore = 0;
  protected particles: Particle[] = [];
  protected enableParticles = true;
  protected enableCombo = true;
  protected enableSound = false;

  constructor(config?: CanvasMinigameConfig) {
    this.name = config?.name ?? 'Canvas Minigame';
    this.enableParticles = config?.enableParticles ?? true;
    this.enableCombo = config?.enableCombo ?? true;
    this.enableSound = config?.enableSound ?? false;
    this.loadHighScore();
  }

  render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.update(ctx, width, height);
    this.drawHUD(ctx, width, height);
  }

  protected abstract update(ctx: CanvasRenderingContext2D, width: number, height: number): void;
  abstract handleClick(x: number, y: number): void;

  reset(): void {
    this.score = 0;
    this.isGameOver = false;
    this.ticks = 0;
    this.difficulty = 1;
    this.gameState = 'ready';
    this.level = 1;
    this.combo = 0;
    this.particles = [];
  }

  getScore(): number {
    return Math.floor(this.score);
  }

  isComplete(): boolean {
    return this.isGameOver;
  }

  protected incrementScore(points: number): void {
    const multiplier = this.enableCombo ? (1 + this.combo * 0.1) : 1;
    const adjustedPoints = points * multiplier;
    this.score += adjustedPoints;
    if (this.score > this.highScore) {
      this.highScore = this.score;
      this.saveHighScore();
    }
  }

  protected endGame(): void {
    this.isGameOver = true;
    this.gameState = 'gameOver';
    if (this.maxCombo < this.combo) {
      this.maxCombo = this.combo;
    }
  }

  protected updateDifficulty(): void {
    const newLevel = 1 + Math.floor(this.ticks / 3600);
    if (newLevel !== this.level) {
      this.level = newLevel;
      this.onLevelUp();
    }
    this.difficulty = 1 + Math.floor(this.ticks / 3600) * 0.2;
  }

  protected onLevelUp(): void {
    // Create level-up particles
    if (this.enableParticles) {
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        this.createParticle(200, 200, Math.cos(angle) * 3, Math.sin(angle) * 3, '#FFD700', 30);
      }
    }
  }

  protected createParticle(
    x: number,
    y: number,
    vx: number,
    vy: number,
    color: string,
    maxLife: number = 20
  ): void {
    if (!this.enableParticles) return;
    
    this.particles.push({
      x,
      y,
      vx,
      vy,
      life: maxLife,
      maxLife,
      size: 4,
      color
    });
  }

  protected updateParticles(): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.1; // gravity
      p.life--;
      p.size = 4 * (p.life / p.maxLife);

      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }

  protected drawParticles(ctx: CanvasRenderingContext2D): void {
    for (const p of this.particles) {
      const alpha = p.life / p.maxLife;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  protected addCombo(): void {
    if (!this.enableCombo) return;
    this.combo++;
  }

  protected resetCombo(): void {
    if (!this.enableCombo) return;
    if (this.combo > this.maxCombo) {
      this.maxCombo = this.combo;
    }
    this.combo = 0;
  }

  protected drawHUD(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    additionalInfo?: string
  ): void {
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 16px Arial';
    
    // Game name
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(this.name, width / 2, 25);
    ctx.textAlign = 'left';
    
    // Score
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 16px Arial';
    ctx.fillText(`Score: ${this.getScore()}`, 10, 25);
    
    // Level
    ctx.fillText(`Level: ${this.level}`, 10, 50);
    
    // Combo
    if (this.enableCombo && this.combo > 0) {
      ctx.fillStyle = '#FFD700';
      ctx.font = 'bold 20px Arial';
      ctx.fillText(`Combo: x${this.combo}`, width - 150, 25);
    }
    
    // Additional info
    if (additionalInfo) {
      ctx.fillStyle = '#fff';
      ctx.font = '12px Arial';
      ctx.fillText(additionalInfo, 10, height - 10);
    }

    // Game over message
    if (this.isGameOver) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 32px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('GAME OVER', width / 2, height / 2 - 30);
      ctx.font = '20px Arial';
      ctx.fillText(`Final Score: ${this.getScore()}`, width / 2, height / 2 + 20);
      if (this.highScore === this.score) {
        ctx.fillStyle = '#FFD700';
        ctx.fillText('NEW HIGH SCORE!', width / 2, height / 2 + 60);
      }
      ctx.textAlign = 'left';
    }
  }

  private loadHighScore(): void {
    try {
      const stored = localStorage.getItem(`${this.id}-highscore`);
      this.highScore = stored ? parseInt(stored, 10) : 0;
    } catch (e) {
      // localStorage not available
      this.highScore = 0;
    }
  }

  private saveHighScore(): void {
    try {
      localStorage.setItem(`${this.id}-highscore`, this.highScore.toString());
    } catch (e) {
      // localStorage not available
    }
  }

  getHighScore(): number {
    return Math.floor(this.highScore);
  }

  getCombo(): number {
    return this.combo;
  }

  getMaxCombo(): number {
    return this.maxCombo;
  }

  getLevel(): number {
    return this.level;
  }

  getGameState(): GameState {
    return this.gameState;
  }

  setGameState(state: GameState): void {
    this.gameState = state;
  }
}
