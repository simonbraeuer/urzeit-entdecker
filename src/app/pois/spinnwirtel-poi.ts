import { IPoi } from './poi.interface';
import { TempestGame } from '../minigames/tempest-game';
import { IMinigame } from '../services/minigames/minigame.interface';

export class SpinnwirtelPoi implements IPoi {
  readonly id = 13;
  readonly name = 'Spinnwirtel in Oberndorf';
  readonly epoch = 'Eisenzeit';
  readonly flur = 'Oberndorf Straße';
  readonly lat = 48.3468;
  readonly lng = 15.6828;
  readonly road = 'Oberndorfer Straße';
  readonly emoji = '🌀';
  readonly fact = 'Tongewichte an Handspindeln für gleichmäßiges Garn.';

  getMinigame(): IMinigame {
    return new TempestGame({
      name: `${this.emoji} ${this.name}`
    });
  }
}
