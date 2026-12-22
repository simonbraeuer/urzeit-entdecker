import { IPoi } from './poi.interface';
import { JoustGame } from '../minigames/joust-game';
import { IMinigame } from '../services/minigames/minigame.interface';

export class HallstattFibulaPoi implements IPoi {
  readonly id = 9;
  readonly name = 'Hallstatt-Fibula am Hang';
  readonly epoch = 'Eisenzeit';
  readonly flur = 'Kellergasse Weg';
  readonly lat = 48.3598;
  readonly lng = 15.6836;
  readonly road = 'Kellergasse';
  readonly emoji = '🧷';
  readonly fact = 'Bogen- und Tierfibeln hielten Gewänder zusammen.';

  getMinigame(): IMinigame {
    return new JoustGame({
      name: `${this.emoji} ${this.name}`
    });
  }
}
