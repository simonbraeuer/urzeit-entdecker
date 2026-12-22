import { IPoi } from './poi.interface';
import { DodgeGame } from '../minigames/dodge-game';
import { IMinigame } from '../services/minigames/minigame.interface';

export class GoldspiralePoi implements IPoi {
  readonly id = 17;
  readonly name = 'Goldspirale am Hügelweg';
  readonly epoch = 'Bronzezeit';
  readonly flur = 'Panoramaweg Nord';
  readonly lat = 48.3684;
  readonly lng = 15.6824;
  readonly road = 'Panoramaweg';
  readonly emoji = '👑';
  readonly fact = 'Spiralröllchen aus Edelmetall.';

  getMinigame(): IMinigame {
    return new DodgeGame({
      name: `${this.emoji} ${this.name}`,
      viewSize: 100
    });
  }
}
