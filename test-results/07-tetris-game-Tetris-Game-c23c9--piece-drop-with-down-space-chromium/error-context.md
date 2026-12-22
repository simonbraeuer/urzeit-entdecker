# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 07-tetris-game.spec.ts >> Tetris Game - E2E Tests >> should handle piece drop with down/space
- Location: e2e\07-tetris-game.spec.ts:77:3

# Error details

```
TypeError: gameRunning.click is not a function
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
  3   | test.describe('Tetris Game - E2E Tests', () => {
  4   |   test('should load Tetris game and display falling pieces', async ({ page }) => {
  5   |     await page.goto('/urzeit-entdecker');
  6   |     
  7   |     // Start game
  8   |     await page.waitForSelector('button:has-text("Begegnung starten")');
  9   |     const startButton = await page.locator('button:has-text("Begegnung starten")').first();
  10  |     await startButton.click();
  11  |     
  12  |     await page.waitForTimeout(1500);
  13  |     
  14  |     // Verify Tetris interface
  15  |     const scoreDisplay = await page.locator('text=Punkte:').isVisible();
  16  |     const gamePanel = await page.locator('button:has-text("Schließen")').isVisible();
  17  |     
  18  |     expect(scoreDisplay).toBeTruthy();
  19  |     expect(gamePanel).toBeTruthy();
  20  |     
  21  |     // Close
  22  |     await gamePanel.click();
  23  |   });
  24  | 
  25  |   test('should handle piece rotation with Z key', async ({ page }) => {
  26  |     await page.goto('/urzeit-entdecker');
  27  |     
  28  |     // Start game
  29  |     const startButton = await page.locator('button:has-text("Begegnung starten")').first();
  30  |     await startButton.click();
  31  |     
  32  |     await page.waitForTimeout(1000);
  33  |     
  34  |     // Rotation controls for Tetris
  35  |     await page.keyboard.press('z');
  36  |     await page.waitForTimeout(200);
  37  |     await page.keyboard.press('x');
  38  |     await page.waitForTimeout(200);
  39  |     
  40  |     // Verify game still active
  41  |     const gameActive = await page.locator('button:has-text("Schließen")').isVisible();
  42  |     expect(gameActive).toBeTruthy();
  43  |     
  44  |     // Close
  45  |     await gameActive.click();
  46  |   });
  47  | 
  48  |   test('should handle left/right movement controls', async ({ page }) => {
  49  |     await page.goto('/urzeit-entdecker');
  50  |     
  51  |     // Start game
  52  |     const startButton = await page.locator('button:has-text("Begegnung starten")').first();
  53  |     await startButton.click();
  54  |     
  55  |     await page.waitForTimeout(1000);
  56  |     
  57  |     // Movement controls
  58  |     for (let i = 0; i < 5; i++) {
  59  |       await page.keyboard.press('ArrowLeft');
  60  |       await page.waitForTimeout(150);
  61  |     }
  62  |     
  63  |     for (let i = 0; i < 5; i++) {
  64  |       await page.keyboard.press('ArrowRight');
  65  |       await page.waitForTimeout(150);
  66  |     }
  67  |     
  68  |     // Check score tracking
  69  |     const scoreDisplay = await page.locator('text=Punkte:').isVisible();
  70  |     expect(scoreDisplay).toBeTruthy();
  71  |     
  72  |     // Close
  73  |     const closeButton = await page.locator('button:has-text("Schließen")').first();
  74  |     await closeButton.click();
  75  |   });
  76  | 
  77  |   test('should handle piece drop with down/space', async ({ page }) => {
  78  |     await page.goto('/urzeit-entdecker');
  79  |     
  80  |     // Start game
  81  |     const startButton = await page.locator('button:has-text("Begegnung starten")').first();
  82  |     await startButton.click();
  83  |     
  84  |     await page.waitForTimeout(1000);
  85  |     
  86  |     // Drop piece controls
  87  |     await page.keyboard.press('ArrowDown');
  88  |     await page.waitForTimeout(200);
  89  |     await page.keyboard.press('Space');
  90  |     await page.waitForTimeout(500);
  91  |     
  92  |     // Game should continue
  93  |     const gameRunning = await page.locator('button:has-text("Schließen")').isVisible();
  94  |     expect(gameRunning).toBeTruthy();
  95  |     
  96  |     // Close
> 97  |     await gameRunning.click();
      |                       ^ TypeError: gameRunning.click is not a function
  98  |   });
  99  | 
  100 |   test('should track line clears and score increases', async ({ page }) => {
  101 |     await page.goto('/urzeit-entdecker');
  102 |     
  103 |     // Start game
  104 |     const startButton = await page.locator('button:has-text("Begegnung starten")').first();
  105 |     await startButton.click();
  106 |     
  107 |     await page.waitForTimeout(1500);
  108 |     
  109 |     // Get initial score
  110 |     const initialScoreElement = await page.locator('text=Punkte:').first();
  111 |     const initialScore = await initialScoreElement.textContent();
  112 |     
  113 |     // Play for extended period to potentially clear lines
  114 |     for (let i = 0; i < 30; i++) {
  115 |       const actions = ['ArrowLeft', 'ArrowRight', 'z', 'ArrowDown'];
  116 |       await page.keyboard.press(actions[i % 4]);
  117 |       await page.waitForTimeout(150);
  118 |     }
  119 |     
  120 |     // Get final score
  121 |     const finalScoreElement = await page.locator('text=Punkte:').first();
  122 |     const finalScore = await finalScoreElement.textContent();
  123 |     
  124 |     // Both scores should be valid
  125 |     expect(initialScore).toMatch(/Punkte:\s*\d+/);
  126 |     expect(finalScore).toMatch(/Punkte:\s*\d+/);
  127 |     
  128 |     // Close
  129 |     const closeButton = await page.locator('button:has-text("Schließen")').first();
  130 |     await closeButton.click();
  131 |   });
  132 | 
  133 |   test('should handle game over and display end state', async ({ page }) => {
  134 |     await page.goto('/urzeit-entdecker');
  135 |     
  136 |     // Start game
  137 |     const startButton = await page.locator('button:has-text("Begegnung starten")').first();
  138 |     await startButton.click();
  139 |     
  140 |     await page.waitForTimeout(1500);
  141 |     
  142 |     // Play for a while to potentially trigger game over
  143 |     for (let i = 0; i < 50; i++) {
  144 |       const actions = ['ArrowDown', 'Space', 'z'];
  145 |       await page.keyboard.press(actions[i % 3]);
  146 |       await page.waitForTimeout(100);
  147 |     }
  148 |     
  149 |     // Check if game over message appears
  150 |     const gameOverDisplay = await page.locator('text=GAME OVER').isVisible().catch(() => false);
  151 |     
  152 |     // Even if not game over, close button should be available
  153 |     const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
  154 |     expect(closeButton).toBeTruthy();
  155 |     
  156 |     // Close
  157 |     await closeButton.click();
  158 |   });
  159 | 
  160 |   test('should maintain consistent gameplay without crashes', async ({ page }) => {
  161 |     await page.goto('/urzeit-entdecker');
  162 |     
  163 |     const errors: string[] = [];
  164 |     page.on('console', msg => {
  165 |       if (msg.type() === 'error') errors.push(msg.text());
  166 |     });
  167 |     
  168 |     // Start game
  169 |     const startButton = await page.locator('button:has-text("Begegnung starten")').first();
  170 |     await startButton.click();
  171 |     
  172 |     await page.waitForTimeout(1500);
  173 |     
  174 |     // Rapid gameplay simulation
  175 |     for (let i = 0; i < 40; i++) {
  176 |       const actions = ['ArrowLeft', 'ArrowRight', 'ArrowDown', 'z', 'Space'];
  177 |       await page.keyboard.press(actions[i % 5]);
  178 |       await page.waitForTimeout(100);
  179 |     }
  180 |     
  181 |     // Check for critical errors
  182 |     const criticalErrors = errors.filter(e => !e.includes('leaflet'));
  183 |     expect(criticalErrors.length).toBe(0);
  184 |     
  185 |     // Close
  186 |     const closeButton = await page.locator('button:has-text("Schließen")').first();
  187 |     await closeButton.click();
  188 |   });
  189 | });
  190 | 
```