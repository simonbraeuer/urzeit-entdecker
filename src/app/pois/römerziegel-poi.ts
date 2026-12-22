import { IPoi } from './poi.interface';
import { PhoenixGame } from '../minigames/phoenix-game';
import { IMinigame } from '../services/minigames/minigame.interface';

export class RoemerziegelPoi implements IPoi {
  readonly id = 16;
  readonly name = 'Römerziegel am Straßenrand';
  readonly epoch = 'Römerzeit';
  readonly flur = 'Limes-Zubringer';
  readonly lat = 48.3516;
  readonly lng = 15.7042;
  readonly road = 'Gemeindestraße Ost';
  readonly emoji = '🧱';
  readonly fact = 'Gestempelte Ziegel der Antike.';

  getMinigame(): IMinigame {
    return new PhoenixGame({
      name: `${this.emoji} ${this.name}`
    });
  }
}
