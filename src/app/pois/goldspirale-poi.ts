import { IPoi } from './poi.interface';
import { TappingGame } from '../minigames/tapping-game';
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
    return new TappingGame({
      name: `${this.emoji} ${this.name}`,
      sequenceLength: 9,
      scorePerTap: 20
    });
  }
}
