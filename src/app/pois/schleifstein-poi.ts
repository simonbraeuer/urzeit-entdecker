import { IPoi } from './poi.interface';
import { TappingGame } from '../minigames/tapping-game';
import { IMinigame } from '../services/minigames/minigame.interface';

export class SchleifsteinPoi implements IPoi {
  readonly id = 14;
  readonly name = 'Schleifstein an der Furt';
  readonly epoch = 'Steinzeit';
  readonly flur = 'Traisen-Steg Weg';
  readonly lat = 48.3569;
  readonly lng = 15.6939;
  readonly road = 'Steg-Zugang';
  readonly emoji = '🪨';
  readonly fact = 'Sandsteinplatten zum Schärfen von Beilen.';

  getMinigame(): IMinigame {
    return new TappingGame({
      name: `${this.emoji} ${this.name}`,
      sequenceLength: 11,
      scorePerTap: 20
    });
  }
}
