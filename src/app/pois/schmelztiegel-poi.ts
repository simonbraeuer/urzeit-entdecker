import { IPoi } from './poi.interface';
import { TappingGame } from '../minigames/tapping-game';
import { IMinigame } from '../services/minigames/minigame.interface';

export class SchmelztiegelPoi implements IPoi {
  readonly id = 19;
  readonly name = 'Schmelztiegel am Hangweg';
  readonly epoch = 'Bronzezeit';
  readonly flur = 'Weinleiten-Weg';
  readonly lat = 48.3612;
  readonly lng = 15.6754;
  readonly road = 'Weinleiten-Weg';
  readonly emoji = '🔥';
  readonly fact = 'Bronzelegierung im kleinen Schmelztiegel.';

  getMinigame(): IMinigame {
    return new TappingGame({
      name: `${this.emoji} ${this.name}`,
      sequenceLength: 11,
      scorePerTap: 20
    });
  }
}
