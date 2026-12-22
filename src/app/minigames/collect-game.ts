import { CrispWrapperGame, CrispGameConfig } from './crisp-wrapper-game';

declare const g: any;

export class CollectGame extends CrispWrapperGame {
  readonly id = 'collect';
  readonly type = 'collect' as const;

  constructor(config?: CrispGameConfig) {
    super({ ...config, name: config?.name ?? 'Sammeln' });
  }

  protected createGame(): any {
    return g.createGame({
      viewSize: { x: 100, y: 100 },
      create: () => {
        g.addScore(0);
      },
      update: () => {
        if (!g.box({ x: g.width * 0.5, y: g.height * 0.5, w: 7, h: 7, hitBox: 'rect' })) {
          g.addScore(1);
          g.play('coin');
        }
      }
    });
  }

  protected initializeGame(): void {
    // Initialize if needed
  }
}
