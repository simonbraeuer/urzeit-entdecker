# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 06-snake-game.spec.ts >> Snake Game - E2E Tests >> should respond to arrow key input
- Location: e2e\06-snake-game.spec.ts:25:3

# Error details

```
TypeError: gameActive.click is not a function
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e3]:
    - banner [ref=e4]:
      - strong [ref=e5]: 🦣 Urzeit-Entdecker (0/20)
      - generic [ref=e6]:
        - button "🚶 Klick-Gehen" [ref=e7]
        - button "📍 Zu mir" [ref=e8]
        - button "🗺️ Urzeit-Karte (EPSG:3857)" [ref=e9]
        - button "🏛️ Museum" [ref=e10]
        - button "📜 Urkunde" [ref=e11]
    - generic [ref=e12]:
      - generic [ref=e13]:
        - checkbox "Schichten" [checked] [ref=e14]
        - text: Schichten
      - generic [ref=e15]:
        - checkbox "Ausgrabung" [checked] [ref=e16]
        - text: Ausgrabung
      - generic [ref=e17]:
        - checkbox "Wege" [checked] [ref=e18]
        - text: Wege
    - generic [ref=e19]:
      - generic:
        - generic:
          - img:
            - generic:
              - generic [ref=e20] [cursor=pointer]
              - generic [ref=e21] [cursor=pointer]
              - generic [ref=e22] [cursor=pointer]
              - generic [ref=e23] [cursor=pointer]
              - generic [ref=e24] [cursor=pointer]
        - generic:
          - button "Marker" [ref=e25] [cursor=pointer]
          - button "Marker" [ref=e26] [cursor=pointer]
          - button "Marker" [ref=e27] [cursor=pointer]
          - button "Marker" [ref=e28] [cursor=pointer]
          - button "Marker" [ref=e29] [cursor=pointer]
          - button "Marker" [ref=e30] [cursor=pointer]
          - button "Marker" [ref=e31] [cursor=pointer]
          - button "Marker" [ref=e32] [cursor=pointer]
          - button "Marker" [ref=e33] [cursor=pointer]
          - button "Marker" [ref=e34] [cursor=pointer]
          - button "Marker" [ref=e35] [cursor=pointer]
          - button "Marker" [ref=e36] [cursor=pointer]
          - button "Marker" [ref=e37] [cursor=pointer]
          - button "Marker" [ref=e38] [cursor=pointer]
          - button "Marker" [ref=e39] [cursor=pointer]
          - button "Marker" [ref=e40] [cursor=pointer]
          - button "Marker" [ref=e41] [cursor=pointer]
          - button "Marker" [ref=e42] [cursor=pointer]
          - button "Marker" [ref=e43] [cursor=pointer]
          - button "Marker" [ref=e44] [cursor=pointer]
      - generic:
        - generic [ref=e45]:
          - button "Zoom in" [ref=e46] [cursor=pointer]: +
          - button "Zoom out" [ref=e47] [cursor=pointer]: −
        - link "Leaflet" [ref=e49] [cursor=pointer]:
          - /url: https://leafletjs.com/
    - generic [ref=e54]:
      - generic [ref=e55]:
        - generic [ref=e56]: 🏛️ Urzeitmuseum Nussdorf-Traisental
        - generic [ref=e57]: 0 m · Marktplatz · Jungsteinzeit & Eiszeit
      - generic [ref=e58]:
        - button "Hierher gehen" [ref=e59]
        - button "🎮 Begegnung starten" [active] [ref=e60]
  - generic [ref=e61]:
    - generic [ref=e62]: 🏛️ Urzeitmuseum Nussdorf-Traisental
    - button "✕ Schließen" [ref=e63] [cursor=pointer]
    - generic [ref=e64] [cursor=pointer]
    - generic [ref=e65]:
      - generic [ref=e66]: "Punkte: 0"
      - generic [ref=e67]: ⏳ Spielend...
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | 
  3   | test.describe('Snake Game - E2E Tests', () => {
  4   |   test('should load Snake game and display game interface', async ({ page }) => {
  5   |     await page.goto('/urzeit-entdecker');
  6   |     
  7   |     // Start first game (Snake)
  8   |     await page.waitForSelector('button:has-text("Begegnung starten")');
  9   |     const startButton = await page.locator('button:has-text("Begegnung starten")').first();
  10  |     await startButton.click();
  11  |     
  12  |     await page.waitForTimeout(1500);
  13  |     
  14  |     // Verify game interface
  15  |     const scoreDisplay = await page.locator('text=Punkte:').isVisible();
  16  |     const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
  17  |     
  18  |     expect(scoreDisplay).toBeTruthy();
  19  |     expect(closeButton).toBeTruthy();
  20  |     
  21  |     // Close game
  22  |     await closeButton.click();
  23  |   });
  24  | 
  25  |   test('should respond to arrow key input', async ({ page }) => {
  26  |     await page.goto('/urzeit-entdecker');
  27  |     
  28  |     // Start game
  29  |     const startButton = await page.locator('button:has-text("Begegnung starten")').first();
  30  |     await startButton.click();
  31  |     
  32  |     await page.waitForTimeout(1000);
  33  |     
  34  |     // Send snake movement commands
  35  |     await page.keyboard.press('ArrowUp');
  36  |     await page.waitForTimeout(200);
  37  |     await page.keyboard.press('ArrowRight');
  38  |     await page.waitForTimeout(200);
  39  |     await page.keyboard.press('ArrowDown');
  40  |     await page.waitForTimeout(200);
  41  |     await page.keyboard.press('ArrowLeft');
  42  |     await page.waitForTimeout(200);
  43  |     
  44  |     // Verify game still active
  45  |     const gameActive = await page.locator('button:has-text("Schließen")').isVisible();
  46  |     expect(gameActive).toBeTruthy();
  47  |     
  48  |     // Close
> 49  |     await gameActive.click();
      |                      ^ TypeError: gameActive.click is not a function
  50  |   });
  51  | 
  52  |   test('should track score during gameplay', async ({ page }) => {
  53  |     await page.goto('/urzeit-entdecker');
  54  |     
  55  |     // Start game
  56  |     const startButton = await page.locator('button:has-text("Begegnung starten")').first();
  57  |     await startButton.click();
  58  |     
  59  |     await page.waitForTimeout(1000);
  60  |     
  61  |     // Get initial score
  62  |     const initialScore = await page.locator('text=Punkte:').first().textContent();
  63  |     
  64  |     // Play for a bit
  65  |     for (let i = 0; i < 10; i++) {
  66  |       const directions = ['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'];
  67  |       await page.keyboard.press(directions[i % 4]);
  68  |       await page.waitForTimeout(150);
  69  |     }
  70  |     
  71  |     // Get final score
  72  |     const finalScore = await page.locator('text=Punkte:').first().textContent();
  73  |     
  74  |     // Both should be valid score displays
  75  |     expect(initialScore).toMatch(/Punkte:\s*\d+/);
  76  |     expect(finalScore).toMatch(/Punkte:\s*\d+/);
  77  |     
  78  |     // Close
  79  |     const closeButton = await page.locator('button:has-text("Schließen")').first();
  80  |     await closeButton.click();
  81  |   });
  82  | 
  83  |   test('should handle continuous movement without crashes', async ({ page }) => {
  84  |     await page.goto('/urzeit-entdecker');
  85  |     
  86  |     const errors: string[] = [];
  87  |     page.on('console', msg => {
  88  |       if (msg.type() === 'error') errors.push(msg.text());
  89  |     });
  90  |     
  91  |     // Start game
  92  |     const startButton = await page.locator('button:has-text("Begegnung starten")').first();
  93  |     await startButton.click();
  94  |     
  95  |     await page.waitForTimeout(1000);
  96  |     
  97  |     // Rapid input sequence
  98  |     for (let i = 0; i < 20; i++) {
  99  |       const directions = ['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'];
  100 |       await page.keyboard.press(directions[i % 4]);
  101 |       await page.waitForTimeout(100);
  102 |     }
  103 |     
  104 |     // Check no critical errors
  105 |     const criticalErrors = errors.filter(e => !e.includes('leaflet'));
  106 |     expect(criticalErrors.length).toBe(0);
  107 |     
  108 |     // Close
  109 |     const closeButton = await page.locator('button:has-text("Schließen")').first();
  110 |     await closeButton.click();
  111 |   });
  112 | 
  113 |   test('should allow game closure and return to map', async ({ page }) => {
  114 |     await page.goto('/urzeit-entdecker');
  115 |     
  116 |     // Start game
  117 |     const startButton = await page.locator('button:has-text("Begegnung starten")').first();
  118 |     await startButton.click();
  119 |     
  120 |     await page.waitForTimeout(1000);
  121 |     
  122 |     // Close game
  123 |     const closeButton = await page.locator('button:has-text("Schließen")').first();
  124 |     await closeButton.click();
  125 |     
  126 |     await page.waitForTimeout(500);
  127 |     
  128 |     // Verify back to map view
  129 |     const mapButtons = await page.locator('button:has-text("Begegnung starten")').count();
  130 |     expect(mapButtons).toBeGreaterThan(0);
  131 |   });
  132 | });
  133 | 
```