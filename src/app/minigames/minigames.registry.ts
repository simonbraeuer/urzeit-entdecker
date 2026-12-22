import { ClickGame } from './click-game';
import { TappingGame } from './tapping-game';
import { IMinigame } from '../services/minigames/minigame.interface';

export const ALL_MINIGAMES: IMinigame[] = [
  new ClickGame(),
  new TappingGame(),
];

export function getMinigameByToken(token: 'click' | 'tapping'): IMinigame | undefined {
  return ALL_MINIGAMES.find(game => game.type === token);
}
