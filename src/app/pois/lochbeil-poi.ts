import { IPoi } from './poi.interface';
import { DigDugGame } from '../minigames/digdug-game';
import { IMinigame } from '../services/minigames/minigame.interface';

export class LochbeilPoi implements IPoi {
  readonly id = 12;
  readonly name = 'Lochbeil am Hohlweg';
  readonly epoch = 'Kupferzeit';
  readonly flur = 'Hohlweg West';
  readonly lat = 48.3541;
  readonly lng = 15.6762;
  readonly road = 'Hohlweg';
  readonly emoji = '🔨';
  readonly fact = 'Durchbohrte Steinäxte aus der Kupferzeit.';

  getMinigame(): IMinigame {
    return new DigDugGame({
      name: `${this.emoji} ${this.name}`
    });
  }
}
