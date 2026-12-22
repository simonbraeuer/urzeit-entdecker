import { IPoi } from './poi.interface';
import { CollectGame } from '../minigames/collect-game';
import { IMinigame } from '../services/minigames/minigame.interface';

export class MuseumNussdorfPoi implements IPoi {
  readonly id = 1;
  readonly name = 'Urzeitmuseum Nussdorf-Traisental';
  readonly epoch = 'Jungsteinzeit & Eiszeit';
  readonly flur = 'Marktplatz 1';
  readonly lat = 48.3563;
  readonly lng = 15.6897;
  readonly road = 'Marktplatz';
  readonly emoji = '🏛️';
  readonly fact = 'Zentrales Museum in Nußdorf ob der Traisen (Marktpl. 1 · Di–So 09:00–17:00).';

  getMinigame(): IMinigame {
    return new CollectGame({
      name: `${this.emoji} ${this.name}`
    });
  }
}
