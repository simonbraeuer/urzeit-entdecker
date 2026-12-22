import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, OnDestroy, effect, inject, signal, viewChild, Type } from '@angular/core';
import * as L from 'leaflet';
import { createEmojiIcon } from './utils/emoji-icon';
import { PoiService, MuseumNussdorfPoi, MammutStoßzahnPoi, LossSchaedelPoi, BronzebeilPoi, KeramikgefaessPoi, FeuersteinKlingePoi, BernsteinKettePoi, RoemischeMuenzePoi, HallstattFibulaPoi, KnochennadelPoi, UrzeitSaemenPoi, LochbeilPoi, SpinnwirtelPoi, SchleifsteinPoi, BronzeSichelPoi, RoemerziegelPoi, GoldspiralePoi, MushelAnhaengerPoi, SchmelztiegelPoi, SchatzkatmerSiegelPoi, IPoi } from './pois';
import { ProgressService } from './services/progress.service';
import { MinigameManager } from './services/minigames/minigame-manager.service';

const ENCOUNTER_RADIUS_M = 180;

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display:flex;flex-direction:column;width:100%;height:100%;padding:12px;gap:10px;box-sizing:border-box;overflow:hidden;">
      <header class="no-print" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <strong>🦣 Urzeit-Entdecker ({{ progress.progress().found.length }}/{{ pois().length }})</strong>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" (click)="toggleGps()">{{ gpsActive() ? '📡 GPS aktiv' : '🚶 Klick-Gehen' }}</button>
          <button type="button" (click)="centerOnPlayer()">📍 Zu mir</button>
          <button type="button" (click)="useUrzeitFallback.set(!useUrzeitFallback())">
            {{ useUrzeitFallback() ? '🗺️ OpenTopoMap' : '🗺️ Urzeit-Karte (EPSG:3857)' }}
          </button>
          <button type="button" (click)="showMuseum.set(true)">🏛️ Museum</button>
          <button type="button" (click)="showCertificate.set(true)">📜 Urkunde</button>
        </div>
      </header>

      <div class="no-print" style="display:flex;gap:8px;flex-wrap:wrap;font-size:0.85rem;">
        <label><input type="checkbox" [checked]="showSchichten()" (change)="showSchichten.set(!showSchichten())" /> Schichten</label>
        <label><input type="checkbox" [checked]="showAusgrabung()" (change)="showAusgrabung.set(!showAusgrabung())" /> Ausgrabung</label>
        <label><input type="checkbox" [checked]="showWege()" (change)="showWege.set(!showWege())" /> Wege</label>
      </div>

      <div #mapHost class="no-print" style="flex:1;min-height:320px;border-radius:12px;overflow:hidden;border:2px solid #d97706;"></div>

      <section class="no-print" style="background:#fffbeb;border:2px solid #d97706;border-radius:12px;padding:10px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;flex-shrink:0;">
        @if (selectedPoi(); as poi) {
          <div>
            <div style="font-weight:700;">{{ poi.emoji }} {{ poi.name }}</div>
            <div style="font-size:0.85rem;">{{ distanceTo(poi) }} m · {{ poi.road }} · {{ poi.epoch }}</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" (click)="walkToPoi(poi)">Hierher gehen</button>
            <button type="button" [disabled]="!isInRange(poi)" (click)="openMiniGame(poi)">
              {{ isInRange(poi) ? '🎮 Begegnung starten' : 'Zu weit (>180m)' }}
            </button>
          </div>
        }
      </section>

      @if (showMuseum()) {
        <section style="background:#fffbeb;border:2px solid #b45309;border-radius:12px;padding:12px;max-height:200px;overflow:auto;flex-shrink:0;">
          <div style="display:flex;justify-content:space-between;"><strong>🏛️ Museum</strong><button type="button" (click)="showMuseum.set(false)">✕</button></div>
          <ul>
            @for (poi of pois(); track poi.id) {
              <li>{{ poi.emoji }} {{ poi.id }}. {{ poi.name }} — {{ isFound(poi.id) ? 'Gefunden' : 'Offen' }}</li>
            }
          </ul>
        </section>
      }

      @if (showCertificate()) {
        <section style="background:#fffbeb;border:2px solid #15803d;border-radius:12px;padding:14px;flex-shrink:0;overflow:auto;max-height:200px;">
          <strong>📜 Urzeit-Entdecker Urkunde</strong>
          <div style="margin:8px 0;">
            <input type="text" placeholder="Name des Kindes" [value]="progress.progress().childName" (input)="onNameInput($event)" />
            <button type="button" (click)="printCertificate()">Drucken</button>
            <button type="button" (click)="showCertificate.set(false)">Schließen</button>
          </div>
          <p>Entdeckt: {{ progress.progress().found.length }} / {{ pois().length }} Fundstellen in Nußdorf ob der Traisen.</p>
        </section>
      }
    </div>

    @if (activeGamePoi(); as gamePoi) {
      <div style="position:fixed;top:0;left:0;right:0;bottom:0;width:100%;height:100%;background:#000;z-index:1000;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:20px;box-sizing:border-box;gap:20px;">
        <div style="position:absolute;top:20px;left:20px;color:#fff;font-size:24px;font-weight:bold;">
          {{ gamePoi.emoji }} {{ gamePoi.name }}
        </div>
        <button type="button" (click)="closeMiniGame()" style="position:absolute;top:20px;right:20px;background:#dc2626;color:#fff;border:none;padding:8px 16px;border-radius:8px;cursor:pointer;font-weight:bold;font-size:16px;">✕ Schließen</button>
        
        <canvas #gameCanvas style="width:90%;max-width:900px;height:70vh;max-height:600px;background:#1e293b;border-radius:12px;cursor:pointer;border:3px solid #d97706;" (click)="onGameCanvasClick($event)"></canvas>
        
        <div style="color:#fff;text-align:center;font-size:20px;">
          <div>Punkte: <span style="font-weight:bold;font-size:28px;">{{ currentGameScore() }}</span></div>
          <div style="margin-top:10px;font-size:18px;">{{ gameCompleted() ? '✓ 🎉 Fertig!' : '⏳ Spielend...' }}</div>
        </div>
      </div>
    }`
})
export class App implements AfterViewInit, OnDestroy {
  readonly progress = inject(ProgressService);
  readonly minigameManager = inject(MinigameManager);
  readonly poiService = inject(PoiService);
  readonly pois = signal<IPoi[]>([]);
  readonly playerLat = signal<number>(48.3563);
  readonly playerLng = signal<number>(15.6897);
  readonly selectedPoi = signal<IPoi | null>(null);
  readonly activeGamePoi = signal<IPoi | null>(null);
  readonly showMuseum = signal<boolean>(false);
  readonly showCertificate = signal<boolean>(false);
  readonly gpsActive = signal<boolean>(false);
  readonly useUrzeitFallback = signal<boolean>(false);
  readonly showSchichten = signal<boolean>(true);
  readonly showAusgrabung = signal<boolean>(true);
  readonly showWege = signal<boolean>(true);
  readonly currentGameScore = signal<number>(0);
  readonly gameCompleted = signal<boolean>(false);

  private readonly mapHost = viewChild<ElementRef<HTMLDivElement>>('mapHost');
  private readonly gameCanvas = viewChild<ElementRef<HTMLCanvasElement>>('gameCanvas');
  private map: L.Map | null = null;
  private playerMarker: L.CircleMarker | null = null;
  private radiusCircle: L.Circle | null = null;
  private poiLayer = L.layerGroup();
  private overlayLayers = {
    schichten: L.layerGroup(),
    ausgrabung: L.layerGroup(),
    wege: L.layerGroup()
  };
  private topoLayer: L.TileLayer | null = null;
  private urzeitLayer: L.GridLayer | null = null;
  private watchId: number | null = null;

  constructor() {
    this.pois.set(this.poiService.getAll());
    
    // Check for poi query parameter for E2E testing
    const params = new URLSearchParams(window.location.search);
    const poiParam = params.get('poi');
    
    let selectedPoiToSet: IPoi | null = null;
    
    if (poiParam) {
      // Try to find POI by ID (numeric) or name (case-insensitive)
      const allPois = this.poiService.getAll();
      const poiId = parseInt(poiParam, 10);
      
      const foundPoi = isNaN(poiId)
        ? allPois.find(p => p.name.toLowerCase().includes(poiParam.toLowerCase()))
        : allPois.find(p => p.id === poiId);
      
      if (foundPoi) {
        selectedPoiToSet = foundPoi;
        // Auto-navigate to POI and ensure it's in range
        this.playerLat.set(foundPoi.lat);
        this.playerLng.set(foundPoi.lng);
      }
    }
    
    // Set selected POI (either from query param or first POI)
    const firstPoi = this.poiService.getAll()[0];
    if (selectedPoiToSet) {
      this.selectedPoi.set(selectedPoiToSet);
    } else if (firstPoi) {
      this.selectedPoi.set(firstPoi);
    }

    effect(() => {
      const pos: [number, number] = [this.playerLat(), this.playerLng()];
      this.playerMarker?.setLatLng(pos);
      this.radiusCircle?.setLatLng(pos);
    });
    effect(() => {
      this.progress.progress();
      this.renderMarkers();
    });
    effect(() => {
      if (!this.map) return;
      this.syncOverlay('schichten', this.showSchichten());
      this.syncOverlay('ausgrabung', this.showAusgrabung());
      this.syncOverlay('wege', this.showWege());
    });
    effect(() => {
      if (!this.map || !this.topoLayer || !this.urzeitLayer) return;
      if (this.useUrzeitFallback()) {
        if (this.map.hasLayer(this.topoLayer)) this.map.removeLayer(this.topoLayer);
        this.urzeitLayer.addTo(this.map).bringToBack();
      } else {
        if (this.map.hasLayer(this.urzeitLayer)) this.map.removeLayer(this.urzeitLayer);
        this.topoLayer.addTo(this.map).bringToBack();
      }
    });
    effect(() => {
      if (this.activeGamePoi()) {
        this.startGameRenderLoop();
      } else {
        this.stopGameRenderLoop();
      }
    });
  }

  ngAfterViewInit(): void {
    const el = this.mapHost()?.nativeElement;
    if (!el) return;
    this.map = L.map(el, {
      crs: L.CRS.EPSG3857,
      center: [this.playerLat(), this.playerLng()],
      zoom: 14,
      minZoom: 12,
      maxZoom: 17,
      maxBounds: L.latLngBounds([48.325, 15.645], [48.395, 15.738]),
      maxBoundsViscosity: 0.9
    });

    this.topoLayer = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
      subdomains: 'abc',
      minZoom: 12,
      maxNativeZoom: 17,
      maxZoom: 17
    });
    this.topoLayer.on('tileerror', () => this.useUrzeitFallback.set(true));

    const UrzeitGrid = L.GridLayer.extend({
      createTile(coords: L.Coords): HTMLElement {
        const canvas = document.createElement('canvas');
        const size = this.getTileSize();
        canvas.width = size.x;
        canvas.height = size.y;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#f4ebd2';
          ctx.fillRect(0, 0, size.x, size.y);
          ctx.strokeStyle = 'rgba(180,83,9,0.25)';
          ctx.strokeRect(0.5, 0.5, size.x - 1, size.y - 1);
          ctx.fillStyle = '#78350f';
          ctx.font = '12px sans-serif';
          ctx.fillText(`EPSG:3857 Urzeit z${coords.z}`, 8, 20);
        }
        return canvas;
      }
    });
    this.urzeitLayer = new (UrzeitGrid as unknown as new (opts?: L.GridLayerOptions) => L.GridLayer)({ minZoom: 12, maxZoom: 18 });
    this.topoLayer.addTo(this.map);

    L.circle([48.3563, 15.6897], { radius: 950, color: '#d97706', fillOpacity: 0.12 }).addTo(this.overlayLayers.schichten);
    L.circle([48.3662, 15.6956], { radius: 420, color: '#dc2626', fillOpacity: 0.14, dashArray: '6,4' }).addTo(this.overlayLayers.ausgrabung);
    L.polyline(this.pois().slice(0, 10).map((p) => [p.lat, p.lng] as [number, number]), { color: '#16a34a', weight: 4, dashArray: '8,6' }).addTo(this.overlayLayers.wege);
    this.overlayLayers.schichten.addTo(this.map);
    this.overlayLayers.ausgrabung.addTo(this.map);
    this.overlayLayers.wege.addTo(this.map);

    this.poiLayer.addTo(this.map);
    this.playerMarker = L.circleMarker([this.playerLat(), this.playerLng()], { radius: 9, color: '#fff', fillColor: '#2563eb', fillOpacity: 1 }).addTo(this.map);
    this.radiusCircle = L.circle([this.playerLat(), this.playerLng()], { radius: ENCOUNTER_RADIUS_M, color: '#2563eb', dashArray: '6,5', fillOpacity: 0.12 }).addTo(this.map);

    this.map.on('click', (e: L.LeafletMouseEvent) => {
      if (this.gpsActive()) return;
      this.playerLat.set(e.latlng.lat);
      this.playerLng.set(e.latlng.lng);
    });
    this.renderMarkers();
  }

  private syncOverlay(key: 'schichten' | 'ausgrabung' | 'wege', visible: boolean): void {
    if (!this.map) return;
    const layer = this.overlayLayers[key];
    if (visible && !this.map.hasLayer(layer)) layer.addTo(this.map);
    if (!visible && this.map.hasLayer(layer)) this.map.removeLayer(layer);
  }

  private renderMarkers(): void {
    this.poiLayer.clearLayers();
    const found = new Set(this.progress.progress().found);
    for (const poi of this.pois()) {
      const isFound = found.has(poi.id);
      const icon = createEmojiIcon(poi.emoji, isFound);
      const m = L.marker([poi.lat, poi.lng], { icon }).bindTooltip(`${poi.id}. ${poi.name} ${isFound ? '✓' : ''}`);
      m.on('click', () => this.selectedPoi.set(poi));
      m.addTo(this.poiLayer);
    }
  }

  distanceTo(poi: IPoi): number {
    const R = 6371000;
    const r = (d: number) => (d * Math.PI) / 180;
    const a =
      Math.sin(r(poi.lat - this.playerLat()) / 2) ** 2 +
      Math.cos(r(this.playerLat())) * Math.cos(r(poi.lat)) * Math.sin(r(poi.lng - this.playerLng()) / 2) ** 2;
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  isInRange(poi: IPoi): boolean {
    return this.distanceTo(poi) <= ENCOUNTER_RADIUS_M;
  }

  isFound(id: number): boolean {
    return this.progress.progress().found.includes(id);
  }

  centerOnPlayer(): void {
    this.map?.panTo([this.playerLat(), this.playerLng()]);
  }

  walkToPoi(poi: IPoi): void {
    this.playerLat.set(poi.lat);
    this.playerLng.set(poi.lng);
    this.selectedPoi.set(poi);
    this.map?.panTo([poi.lat, poi.lng]);
  }

  toggleGps(): void {
    if (this.gpsActive()) {
      if (this.watchId !== null) navigator.geolocation?.clearWatch(this.watchId);
      this.watchId = null;
      this.gpsActive.set(false);
      return;
    }
    if (!navigator.geolocation) return;
    this.gpsActive.set(true);
    this.watchId = navigator.geolocation.watchPosition(
      (p) => {
        this.playerLat.set(p.coords.latitude);
        this.playerLng.set(p.coords.longitude);
      },
      () => this.gpsActive.set(false)
    );
  }

  openMiniGame(poi: IPoi): void {
    if (!this.isInRange(poi)) return;
    this.activeGamePoi.set(poi);
    this.minigameManager.start(poi.getMinigame());
  }

  private renderMiniGame(poi: IPoi): void {
    const canvas = this.gameCanvas()?.nativeElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    this.minigameManager.render(ctx, canvas.width, canvas.height);
    this.currentGameScore.set(this.minigameManager.getScore());
    this.gameCompleted.set(this.minigameManager.isComplete());
  }

  private gameRenderLoop: ReturnType<typeof setInterval> | null = null;

  private startGameRenderLoop(): void {
    if (this.gameRenderLoop) clearInterval(this.gameRenderLoop);
    
    this.gameRenderLoop = setInterval(() => {
      if (this.activeGamePoi()) {
        this.updateCanvasSize();
        this.renderMiniGame(this.activeGamePoi()!);
      }
    }, 50);
  }

  private updateCanvasSize(): void {
    const canvas = this.gameCanvas()?.nativeElement;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    
    if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.scale(dpr, dpr);
    }
  }

  private stopGameRenderLoop(): void {
    if (this.gameRenderLoop) {
      clearInterval(this.gameRenderLoop);
      this.gameRenderLoop = null;
    }
  }

  onGameCanvasClick(event: MouseEvent): void {
    const canvas = this.gameCanvas()?.nativeElement;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    
    // Normalize click coordinates to canvas logical size
    const x = (event.clientX - rect.left) * dpr;
    const y = (event.clientY - rect.top) * dpr;
    
    this.minigameManager.handleClick(x, y);

    if (this.minigameManager.isComplete() && this.activeGamePoi()) {
      this.progress.recordScore(this.activeGamePoi()!.id, this.minigameManager.getScore());
      setTimeout(() => this.closeMiniGame(), 500);
    }
  }

  closeMiniGame(): void {
    this.stopGameRenderLoop();
    this.activeGamePoi.set(null);
    this.currentGameScore.set(0);
    this.gameCompleted.set(false);
  }

  onNameInput(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    this.progress.setChildName(target?.value ?? '');
  }

  printCertificate(): void {
    window.print();
  }

  ngOnDestroy(): void {
    if (this.watchId !== null) navigator.geolocation?.clearWatch(this.watchId);
    this.map?.remove();
  }
}
