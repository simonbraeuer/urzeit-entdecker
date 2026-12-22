import { IPoi } from './poi.interface';
import { TappingGame } from '../minigames/tapping-game';
import { IMinigame } from '../services/minigames/minigame.interface';

export class UrzeitSaemenPoi implements IPoi {
  readonly id = 11;
  readonly name = 'Urzeit-Samen am Rain';
  readonly epoch = 'Neolithikum';
  readonly flur = 'Getsdorf Zufahrt';
  readonly lat = 48.3489;
  readonly lng = 15.6916;
  readonly road = 'Getsdorfer Weg';
  readonly emoji = '🌾';
  readonly fact = 'Verkohlte Emmer- und Einkornreste auf Lössböden.';

  getMinigame(): IMinigame {
    return new TappingGame({
      name: `${this.emoji} ${this.name}`,
      sequenceLength: 8,
      scorePerTap: 20
    });
  }
}
