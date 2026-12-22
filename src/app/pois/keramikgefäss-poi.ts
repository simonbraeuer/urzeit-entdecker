import { IPoi } from './poi.interface';
import { TappingGame } from '../minigames/tapping-game';
import { IMinigame } from '../services/minigames/minigame.interface';

export class KeramikgefaessPoi implements IPoi {
  readonly id = 5;
  readonly name = 'Keramikgefäß Reichersdorf';
  readonly epoch = 'Urnenfelderkultur';
  readonly flur = 'Reichersdorf Dorfplatz';
  readonly lat = 48.3618;
  readonly lng = 15.7024;
  readonly road = 'Reichersdorf Hauptstraße';
  readonly emoji = '🏺';
  readonly fact = 'Fein geglättete Urnen und Schalen aus Reichersdorf.';

  getMinigame(): IMinigame {
    return new TappingGame({
      name: `${this.emoji} ${this.name}`,
      sequenceLength: 7,
      scorePerTap: 20
    });
  }
}
