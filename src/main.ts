import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { MuseumNussdorfPoi, MammutStoßzahnPoi, LossSchaedelPoi, BronzebeilPoi, KeramikgefaessPoi, FeuersteinKlingePoi, BernsteinKettePoi, RoemischeMuenzePoi, HallstattFibulaPoi, KnochennadelPoi, UrzeitSaemenPoi, LochbeilPoi, SpinnwirtelPoi, SchleifsteinPoi, BronzeSichelPoi, RoemerziegelPoi, GoldspiralePoi, MushelAnhaengerPoi, SchmelztiegelPoi, SchatzkatmerSiegelPoi } from './app/pois';

const POI_PROVIDERS = [
  MuseumNussdorfPoi,
  MammutStoßzahnPoi,
  LossSchaedelPoi,
  BronzebeilPoi,
  KeramikgefaessPoi,
  FeuersteinKlingePoi,
  BernsteinKettePoi,
  RoemischeMuenzePoi,
  HallstattFibulaPoi,
  KnochennadelPoi,
  UrzeitSaemenPoi,
  LochbeilPoi,
  SpinnwirtelPoi,
  SchleifsteinPoi,
  BronzeSichelPoi,
  RoemerziegelPoi,
  GoldspiralePoi,
  MushelAnhaengerPoi,
  SchmelztiegelPoi,
  SchatzkatmerSiegelPoi
];

bootstrapApplication(App, {
  providers: [
    { provide: 'POI_PROVIDERS', useValue: POI_PROVIDERS }
  ]
}).catch((err) => console.error(err));
