import { IPoi } from './poi.interface';
import { DefenderGame } from '../minigames/defender-game';
import { IMinigame } from '../services/minigames/minigame.interface';

export class RoemischeMuenzePoi implements IPoi {
  readonly id = 8;
  readonly name = 'Römische Münze am Feldweg';
  readonly epoch = 'Römerzeit';
  readonly flur = 'Ried Steinäcker';
  readonly lat = 48.3509;
  readonly lng = 15.6845;
  readonly road = 'Feldweg Steinäcker';
  readonly emoji = '🪙';
  readonly fact = 'Römische Denare weisen auf nahe Verkehrsrouten hin.';

  getMinigame(): IMinigame {
    return new DefenderGame({
      name: `${this.emoji} ${this.name}`
    });
  }
}
