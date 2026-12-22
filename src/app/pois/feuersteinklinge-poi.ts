import { IPoi } from './poi.interface';
import { SpaceInvadersGame } from '../minigames/spaceinvaders-game';
import { IMinigame } from '../services/minigames/minigame.interface';

export class FeuersteinKlingePoi implements IPoi {
  readonly id = 6;
  readonly name = 'Feuersteinklinge am Steig';
  readonly epoch = 'Steinzeit';
  readonly flur = 'Hochwasserdamm Ost';
  readonly lat = 48.3522;
  readonly lng = 15.6968;
  readonly road = 'Dammweg Traisen Ost';
  readonly emoji = '🗡️';
  readonly fact = 'Geklingte Silex-Werkzeuge für Holz- und Lederarbeit.';

  getMinigame(): IMinigame {
    return new SpaceInvadersGame({
      name: `${this.emoji} ${this.name}`
    });
  }
}
