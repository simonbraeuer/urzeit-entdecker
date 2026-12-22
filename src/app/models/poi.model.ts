export interface PoiItem {
  id: number;
  name: string;
  epoch: string;
  flur: string;
  lat: number;
  lng: number;
  road: string;
  emoji: string;
  game: string;
  gameToken: 'click' | 'tapping';
  fact: string;
}

export interface PlayerProgress {
  found: number[];
  highScores: Record<number, number>;
  childName: string;
}
