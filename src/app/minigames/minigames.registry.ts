import { ClickGame } from './click-game';
import { TappingGame } from './tapping-game';
import { CollectGame } from './collect-game';
import { AvoidGame } from './avoid-game';
import { IMinigame } from '../services/minigames/minigame.interface';

export const ALL_MINIGAMES: IMinigame[] = [
  new ClickGame(),
  new TappingGame(),
  new CollectGame(),
  new AvoidGame(),
];

export function getMinigameByToken(token: 'click' | 'tapping' | 'collect' | 'avoid'): IMinigame | undefined {
  return ALL_MINIGAMES.find(game => game.type === token);
}
