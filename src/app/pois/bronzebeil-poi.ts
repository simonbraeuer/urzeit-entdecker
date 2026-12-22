import { IPoi } from './poi.interface';
import { SplashGame } from '../minigames/splash-game';
import { IMinigame } from '../services/minigames/minigame.interface';

export class BronzebeilPoi implements IPoi {
  readonly id = 4;
  readonly name = 'Bronzebeil am Weinbergweg';
  readonly epoch = 'Bronzezeit';
  readonly flur = 'Ried Eichberg';
  readonly lat = 48.3586;
  readonly lng = 15.6798;
  readonly road = 'Weinberg-Güterweg';
  readonly emoji = '🪓';
  readonly fact = 'Metallverarbeitung und Fernhandel im Traisental.';

  getMinigame(): IMinigame {
    return new SplashGame({
      name: `${this.emoji} ${this.name}`,
      viewSize: 100
    });
  }
}
