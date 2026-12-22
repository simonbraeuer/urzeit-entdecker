import { Injectable, signal } from '@angular/core';
import { PlayerProgress } from '../models/poi.model';

const STORAGE_KEY = 'urzeit_nussdorf_progress_v1';

@Injectable({ providedIn: 'root' })
export class ProgressService {
  readonly progress = signal<PlayerProgress>(this.load());

  private load(): PlayerProgress {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
        return {
          found: Array.isArray(parsed.found) ? parsed.found : [],
          highScores: parsed.highScores && typeof parsed.highScores === 'object' ? parsed.highScores : {},
          childName: typeof parsed.childName === 'string' ? parsed.childName : ''
        };
      }
    } catch (_) {}
    return { found: [], highScores: {}, childName: '' };
  }

  private save(next: PlayerProgress): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (_) {}
  }

  setChildName(childName: string): void {
    this.progress.update((curr) => {
      const next = { ...curr, childName };
      this.save(next);
      return next;
    });
  }

  recordScore(poiId: number, score: number): void {
    this.progress.update((curr) => {
      const found = curr.found.includes(poiId) ? curr.found : [...curr.found, poiId];
      const highScores = {
        ...curr.highScores,
        [poiId]: Math.max(curr.highScores[poiId] ?? 0, score)
      };
      const next = { ...curr, found, highScores };
      this.save(next);
      return next;
    });
  }

  resetProgress(): void {
    const next: PlayerProgress = { found: [], highScores: {}, childName: '' };
    this.save(next);
    this.progress.set(next);
  }
}
