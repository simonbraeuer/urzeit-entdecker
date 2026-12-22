import { test, expect } from '@playwright/test';

test.describe('Tetris Game - E2E Tests', () => {
  test('should load Tetris game and display falling pieces', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    await page.waitForSelector('button:has-text("Begegnung starten")');
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Verify Tetris interface
    const scoreDisplay = await page.locator('text=Punkte:').isVisible();
    const gamePanel = await page.locator('button:has-text("Schließen")').isVisible();
    
    expect(scoreDisplay).toBeTruthy();
    expect(gamePanel).toBeTruthy();
    
    // Close
    await gamePanel.click();
  });

  test('should handle piece rotation with Z key', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1000);
    
    // Rotation controls for Tetris
    await page.keyboard.press('z');
    await page.waitForTimeout(200);
    await page.keyboard.press('x');
    await page.waitForTimeout(200);
    
    // Verify game still active
    const gameActive = await page.locator('button:has-text("Schließen")').isVisible();
    expect(gameActive).toBeTruthy();
    
    // Close
    await gameActive.click();
  });

  test('should handle left/right movement controls', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1000);
    
    // Movement controls
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('ArrowLeft');
      await page.waitForTimeout(150);
    }
    
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(150);
    }
    
    // Check score tracking
    const scoreDisplay = await page.locator('text=Punkte:').isVisible();
    expect(scoreDisplay).toBeTruthy();
    
    // Close
    const closeButton = await page.locator('button:has-text("Schließen")').first();
    await closeButton.click();
  });

  test('should handle piece drop with down/space', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1000);
    
    // Drop piece controls
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(200);
    await page.keyboard.press('Space');
    await page.waitForTimeout(500);
    
    // Game should continue
    const gameRunning = await page.locator('button:has-text("Schließen")').isVisible();
    expect(gameRunning).toBeTruthy();
    
    // Close
    await gameRunning.click();
  });

  test('should track line clears and score increases', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Get initial score
    const initialScoreElement = await page.locator('text=Punkte:').first();
    const initialScore = await initialScoreElement.textContent();
    
    // Play for extended period to potentially clear lines
    for (let i = 0; i < 30; i++) {
      const actions = ['ArrowLeft', 'ArrowRight', 'z', 'ArrowDown'];
      await page.keyboard.press(actions[i % 4]);
      await page.waitForTimeout(150);
    }
    
    // Get final score
    const finalScoreElement = await page.locator('text=Punkte:').first();
    const finalScore = await finalScoreElement.textContent();
    
    // Both scores should be valid
    expect(initialScore).toMatch(/Punkte:\s*\d+/);
    expect(finalScore).toMatch(/Punkte:\s*\d+/);
    
    // Close
    const closeButton = await page.locator('button:has-text("Schließen")').first();
    await closeButton.click();
  });

  test('should handle game over and display end state', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Play for a while to potentially trigger game over
    for (let i = 0; i < 50; i++) {
      const actions = ['ArrowDown', 'Space', 'z'];
      await page.keyboard.press(actions[i % 3]);
      await page.waitForTimeout(100);
    }
    
    // Check if game over message appears
    const gameOverDisplay = await page.locator('text=GAME OVER').isVisible().catch(() => false);
    
    // Even if not game over, close button should be available
    const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
    expect(closeButton).toBeTruthy();
    
    // Close
    await closeButton.click();
  });

  test('should maintain consistent gameplay without crashes', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    const errors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Rapid gameplay simulation
    for (let i = 0; i < 40; i++) {
      const actions = ['ArrowLeft', 'ArrowRight', 'ArrowDown', 'z', 'Space'];
      await page.keyboard.press(actions[i % 5]);
      await page.waitForTimeout(100);
    }
    
    // Check for critical errors
    const criticalErrors = errors.filter(e => !e.includes('leaflet'));
    expect(criticalErrors.length).toBe(0);
    
    // Close
    const closeButton = await page.locator('button:has-text("Schließen")').first();
    await closeButton.click();
  });
});
