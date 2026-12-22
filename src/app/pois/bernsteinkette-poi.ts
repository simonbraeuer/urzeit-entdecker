import { IPoi } from './poi.interface';
import { BoxgunGame } from '../minigames/boxgun-game';
import { IMinigame } from '../services/minigames/minigame.interface';

export class BernsteinKettePoi implements IPoi {
  readonly id = 7;
  readonly name = 'Bernsteinkette vom Pfad';
  readonly epoch = 'Bronzezeit';
  readonly flur = 'Kirchsteig Nußdorf';
  readonly lat = 48.3574;
  readonly lng = 15.6869;
  readonly road = 'Kirchsteig';
  readonly emoji = '📿';
  readonly fact = 'Baltischer Bernstein belegt weite Handelswege.';

  getMinigame(): IMinigame {
    return new BoxgunGame({
      name: `${this.emoji} ${this.name}`,
      viewSize: 100
    });
  }
}
