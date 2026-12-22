import { ClickGame } from './click-game';
import { TappingGame } from './tapping-game';
import { CollectGame } from './collect-game';
import { AvoidGame } from './avoid-game';
import { BoxgunGame } from './boxgun-game';
import { HuntGame } from './hunt-game';
import { SplashGame } from './splash-game';
import { DodgeGame } from './dodge-game';
import { ArcheryGame } from './archery-game';
import { FirewellGame } from './firewell-game';
import { IMinigame } from '../services/minigames/minigame.interface';

export const ALL_MINIGAMES: IMinigame[] = [
  new ClickGame(),
  new TappingGame(),
  new CollectGame(),
  new AvoidGame(),
  new BoxgunGame(),
  new HuntGame(),
  new SplashGame(),
  new DodgeGame(),
  new ArcheryGame(),
  new FirewellGame(),
];

export function getMinigameByToken(token: 'click' | 'tapping' | 'collect' | 'avoid' | 'boxgun' | 'hunt' | 'splash' | 'dodge' | 'archery' | 'firewell'): IMinigame | undefined {
  return ALL_MINIGAMES.find(game => game.type === token);
}
