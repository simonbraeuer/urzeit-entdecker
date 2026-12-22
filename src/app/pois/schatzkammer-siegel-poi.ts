import { IPoi } from './poi.interface';
import { MazeGame } from '../minigames/maze-game';
import { IMinigame } from '../services/minigames/minigame.interface';

export class SchatzkatmerSiegelPoi implements IPoi {
  readonly id = 20;
  readonly name = 'Schatzkammer-Siegel';
  readonly epoch = 'Alle Epochen';
  readonly flur = 'Museumshof Weg';
  readonly lat = 48.3556;
  readonly lng = 15.6884;
  readonly road = 'Museumshof-Zugang';
  readonly emoji = '🗝️';
  readonly fact = 'Das Finalsiegel aller Epochen im Traisental.';

  getMinigame(): IMinigame {
    return new MazeGame({
      name: `${this.emoji} ${this.name}`
    });
  }
}
