import { CrispWrapperGame, CrispGameConfig } from './crisp-wrapper-game';

declare const g: any;

export class AvoidGame extends CrispWrapperGame {
  readonly id = 'avoid';
  readonly type = 'avoid' as const;

  constructor(config?: CrispGameConfig) {
    super({ ...config, name: config?.name ?? 'Ausweichen' });
  }

  protected createGame(): any {
    return g.createGame({
      viewSize: { x: 100, y: 100 },
      create: () => {
        g.addScore(0);
      },
      update: () => {
        if (g.input.isPressed) {
          g.addScore(1);
        }
      }
    });
  }

  protected initializeGame(): void {
    // Initialize if needed
  }
}
