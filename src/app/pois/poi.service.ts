import { Injectable, Inject, Type } from '@angular/core';
import { IPoi } from './poi.interface';

@Injectable({ providedIn: 'root' })
export class PoiService {
  private pois = new Map<number, IPoi>();

  constructor(@Inject('POI_PROVIDERS') poiClasses: Type<IPoi>[]) {
    poiClasses.forEach(PoiClass => {
      const poi = new PoiClass();
      this.pois.set(poi.id, poi);
    });
  }

  getAll(): IPoi[] {
    return Array.from(this.pois.values()).sort((a, b) => a.id - b.id);
  }

  getById(id: number): IPoi | undefined {
    return this.pois.get(id);
  }
}
