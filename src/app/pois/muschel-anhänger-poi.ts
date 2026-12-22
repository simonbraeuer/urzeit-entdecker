import { IPoi } from './poi.interface';
import { FirewellGame } from '../minigames/firewell-game';
import { IMinigame } from '../services/minigames/minigame.interface';

export class MushelAnhaengerPoi implements IPoi {
  readonly id = 18;
  readonly name = 'Muschel-Anhänger am Steg';
  readonly epoch = 'Jungsteinzeit';
  readonly flur = 'Auen-Rundweg';
  readonly lat = 48.3629;
  readonly lng = 15.6998;
  readonly road = 'Auen-Rundweg';
  readonly emoji = '🐚';
  readonly fact = 'Spondylus-Muscheln aus dem Mittelmeer.';

  getMinigame(): IMinigame {
    return new FirewellGame({
      name: `${this.emoji} ${this.name}`,
      viewSize: 100
    });
  }
}
