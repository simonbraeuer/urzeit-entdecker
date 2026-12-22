import { IPoi } from './poi.interface';
import { TappingGame } from '../minigames/tapping-game';
import { IMinigame } from '../services/minigames/minigame.interface';

export class KnochennadelPoi implements IPoi {
  readonly id = 10;
  readonly name = 'Knochennadel am Uferweg';
  readonly epoch = 'Jungsteinzeit';
  readonly flur = 'Auwald-Promenade';
  readonly lat = 48.3592;
  readonly lng = 15.6974;
  readonly road = 'Auwald-Wanderweg';
  readonly emoji = '🦴';
  readonly fact = 'Durchlochte Knochennadeln aus dem Jungsteinzeit-Alltag.';

  getMinigame(): IMinigame {
    return new TappingGame({
      name: `${this.emoji} ${this.name}`,
      sequenceLength: 7,
      scorePerTap: 20
    });
  }
}
