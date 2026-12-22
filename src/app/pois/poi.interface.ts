import { IMinigame } from '../services/minigames/minigame.interface';

export interface IPoi {
  readonly id: number;
  readonly name: string;
  readonly epoch: string;
  readonly flur: string;
  readonly lat: number;
  readonly lng: number;
  readonly road: string;
  readonly emoji: string;
  readonly fact: string;

  getMinigame(): IMinigame;
}
