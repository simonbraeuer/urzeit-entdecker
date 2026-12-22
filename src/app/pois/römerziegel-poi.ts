import { IPoi } from './poi.interface';
import { TappingGame } from '../minigames/tapping-game';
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
    return new TappingGame({
      name: `${this.emoji} ${this.name}`,
      sequenceLength: 8,
      scorePerTap: 20
    });
  }
}
