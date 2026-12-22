# E2E Tests für Urzeit-Entdecker

Dieses Verzeichnis enthält End-to-End Tests mit Playwright für das Urzeit-Entdecker Minigame-System.

## 🎮 Test-Struktur

### 1. **01-navigation.spec.ts** - POI Navigation
- App-Laden mit POIs auf der Karte
- POI-Info Panel Anzeige
- Navigation zwischen POIs

### 2. **02-gameplay.spec.ts** - Spiel-Start und Interaktion
- Starten eines Minigames
- Score-Anzeige während des Spielens
- Spieler-Interaktion via Click
- Spiel schließen und zur Karte zurückkehren

### 3. **03-scoring.spec.ts** - Score- und Level-System
- Anfangsscore (0)
- Score-Verfolgung während des Spielens
- LocalStorage-Persistenz
- Spiel-Session Dauer
- Level-Indikator
- Score-Reset zwischen Spielen

### 4. **04-combo-highscore.spec.ts** - Combo und High Score
- Combo-System Initialisierung
- Multiple Spiele spielen
- High Score Tracking über Sessions
- Game Over Erkennung
- Score-Reset zwischen Spielen

### 5. **05-all-games.spec.ts** - Alle Minigames
- Verfügbarkeit aller Spiele
- CollectGame für Museum-POI
- Game Switching
- UI Konsistenz
- Fehlertoleranz

## 🚀 Tests ausführen

```bash
# Alle Tests ausführen
npm run e2e

# Tests mit interaktiver UI
npm run e2e:ui

# Debug Mode
npm run e2e:debug

# HTML Report anzeigen
npm run e2e:report
```

## 📊 Test-Abdeckung

Die Tests decken folgende Aspekte ab:

✅ **Navigation**
- POI-Liste Laden
- Karten-Interaktion
- Info-Panel Navigation

✅ **Gameplay**
- Spiel-Start
- Spieler-Eingabe (Clicks)
- Spiel-Ende

✅ **Scoring**
- Score-Tracking
- Schwierigkeitsgrad
- Level-System
- Persistierung

✅ **Features**
- Combo-Multiplier
- High Score Tracking
- Game Over State
- Score Reset

✅ **Stabilität**
- Keine Console Errors
- UI Konsistenz
- Crash-Freiheit

## 🎯 KI-Integration

Diese Tests sind speziell für KI-Automation optimiert:

1. **Programmatisch** - Vollständig über TypeScript APIs steuerbar
2. **Analysierbar** - JSON Reports für automatische Analyse
3. **Screenshots** - Visual Regression Testing möglich
4. **Deterministic** - Wiederholbar und zuverlässig
5. **Fast** - Schnelle Ausführung für häufiges Testing

## 📝 Beispiel: KI-gesteuerte Test-Ausführung

```typescript
// Die KI kann Tests wie folgt generieren und ausführen:
await page.goto('/urzeit-entdecker');
await page.click('button:has-text("Begegnung starten")');

// Visual Analysis
const screenshot = await page.screenshot();
// KI analysiert: "Game started, Score: 0, Level: 1"

// Gameplay
const canvas = await page.locator('canvas').boundingBox();
await page.click(canvas.x + canvas.width/2, canvas.y + canvas.height/2);

// Verify
const score = await page.locator('text=Punkte').textContent();
// KI prüft: "Score updated or maintained"
```

## 🔧 Konfiguration

**playwright.config.ts:**
- Chromium Browser
- http://localhost:4200 Base URL
- Screenshots bei Fehlern
- HTML Reports
- Automatic Server Start

## 📌 Notes

- Tests benötigen einen laufenden dev server (`npm start`)
- Oder Playwright startet den Server automatisch
- Tests sind unabhängig und können parallel laufen
- Jeder Test kann isoliert ausgeführt werden

```bash
npx playwright test 02-gameplay.spec.ts
npx playwright test 02-gameplay.spec.ts:3  # Nur Test 3
```

## 🐛 Debugging

```bash
# UI Mode (interaktiv)
npm run e2e:ui

# Mit Debugger
npm run e2e:debug

# Verbose Output
npx playwright test --verbose

# Trace Viewer
npx playwright show-trace trace.zip
```

## ✅ CI/CD Integration

Die Tests können in CI/CD Pipelines verwendet werden:

```yaml
# GitHub Actions Example
- name: Run E2E tests
  run: npm run e2e
  
- name: Upload Report
  if: always()
  uses: actions/upload-artifact@v2
  with:
    name: playwright-report
    path: playwright-report/
```
