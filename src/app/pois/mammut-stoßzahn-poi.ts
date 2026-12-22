import { IPoi } from './poi.interface';
import { TappingGame } from '../minigames/tapping-game';
import { IMinigame } from '../services/minigames/minigame.interface';

export class MammutStoßzahnPoi implements IPoi {
  readonly id = 2;
  readonly name = 'Mammut-Stoßzahn am Bachweg';
  readonly epoch = 'Jungpaläolithikum';
  readonly flur = 'Traisental-Radweg Süd';
  readonly lat = 48.3548;
  readonly lng = 15.6948;
  readonly road = 'Traisental-Radweg';
  readonly emoji = '🦣';
  readonly fact = 'Eiszeitliche Knochen- und Stoßzahnfunde aus dem Löss nahe der Traisen.';

  getMinigame(): IMinigame {
    return new TappingGame({
      name: `${this.emoji} ${this.name}`,
      sequenceLength: 9,
      scorePerTap: 20
    });
  }
}
