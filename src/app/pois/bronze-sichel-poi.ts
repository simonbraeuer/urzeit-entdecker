import { IPoi } from './poi.interface';
import { LunarLanderGame } from '../minigames/lunarlander-game';
import { IMinigame } from '../services/minigames/minigame.interface';

export class BronzeSichelPoi implements IPoi {
  readonly id = 15;
  readonly name = 'Bronze-Sichel am Pfad';
  readonly epoch = 'Spätbronzezeit';
  readonly flur = 'Ried Breite';
  readonly lat = 48.3641;
  readonly lng = 15.6889;
  readonly road = 'Flurweg Breite';
  readonly emoji = '🌙';
  readonly fact = 'Knopfsicheln für die Getreideernte im Traisental.';

  getMinigame(): IMinigame {
    return new LunarLanderGame({
      name: `${this.emoji} ${this.name}`
    });
  }
}
