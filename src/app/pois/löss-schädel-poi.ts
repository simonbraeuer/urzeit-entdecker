import { IPoi } from './poi.interface';
import { CentipedeGame } from '../minigames/centipede-game';
import { IMinigame } from '../services/minigames/minigame.interface';

export class LossSchaedelPoi implements IPoi {
  readonly id = 3;
  readonly name = 'Löss-Schädel von Franzhausen';
  readonly epoch = 'Frühbronzezeit';
  readonly flur = 'Franzhausen Ortsstraße';
  readonly lat = 48.3662;
  readonly lng = 15.6956;
  readonly road = 'Ortsstraße Franzhausen';
  readonly emoji = '💀';
  readonly fact = 'Bedeutendes frühbronzezeitliches Gräberfeld in Franzhausen.';

  getMinigame(): IMinigame {
    return new CentipedeGame({
      name: `${this.emoji} ${this.name}`
    });
  }
}
