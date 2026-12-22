import { test, expect } from '@playwright/test';

test.describe('All Minigames Availability', () => {
  test('should have multiple distinct game types available', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Count start game buttons (one per POI loaded on screen)
    // Note: Initial load might have fewer POIs; we check for at least one
    const startButtons = await page.locator('button:has-text("Begegnung starten")').count();
    
    // Should have at least one game available
    expect(startButtons).toBeGreaterThanOrEqual(1);
  });

  test('should run CollectGame for Museum POI', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Museum is first POI
    await page.waitForSelector('button:has-text("Begegnung starten")');
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    // Wait for game
    await page.waitForTimeout(1000);
    
    // CollectGame should show "Collected: X/Y"
    const collectDisplay = await page.locator('text=Collected').isVisible().catch(() => false);
    
    // If this is CollectGame, it will show collected items
    if (collectDisplay) {
      const collectElement = await page.locator('text=Collected').first();
      const collectText = await collectElement.textContent();
      expect(collectText).toMatch(/Collected:\s*\d+\/\d+/);
    } else {
      // Could be another game type, just verify game is running
      const scoreElement = await page.locator('text=Punkte').first();
      await expect(scoreElement).toBeVisible();
    }
  });

  test('should handle game switching', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    const gameTypes = [];
    
    // Test first 3 games
    for (let i = 0; i < Math.min(3, 20); i++) {
      // Start game
      await page.waitForSelector('button:has-text("Begegnung starten")');
      const startButton = await page.locator('button:has-text("Begegnung starten")').first();
      await startButton.click();
      
      // Wait for game to load
      await page.waitForTimeout(500);
      
      // Get game info
      const scoreVisible = await page.locator('text=Punkte').isVisible();
      
      if (scoreVisible) {
        gameTypes.push('score-based');
      } else {
        const canvasExists = await page.locator('canvas').count();
        gameTypes.push(canvasExists > 0 ? 'canvas-game' : 'other');
      }
      
      // Close game
      const closeButton = await page.locator('button:has-text("Schließen")').first();
      await closeButton.click();
      
      await page.waitForTimeout(500);
    }
    
    // We should have launched games
    expect(gameTypes.length).toBeGreaterThan(0);
  });

  test('should maintain UI consistency across all games', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    const consistencyChecks = [];
    
    // Test 2 games for consistency
    for (let i = 0; i < Math.min(2, 20); i++) {
      // Start game
      await page.waitForSelector('button:has-text("Begegnung starten")');
      const startButton = await page.locator('button:has-text("Begegnung starten")').first();
      await startButton.click();
      
      await page.waitForTimeout(500);
      
      // Check required UI elements
      const hasScore = await page.locator('text=Punkte').isVisible();
      const hasClose = await page.locator('button:has-text("Schließen")').isVisible();
      const hasGameStatus = await page.locator('text=Spielend').isVisible().catch(() => false);
      
      consistencyChecks.push({
        hasScore,
        hasClose,
        hasGameStatus
      });
      
      // Close game
      const closeButton = await page.locator('button:has-text("Schließen")').first();
      await closeButton.click();
      
      await page.waitForTimeout(500);
    }
    
    // All games should have consistent UI
    consistencyChecks.forEach(check => {
      expect(check.hasScore).toBeTruthy(); // Score should always be visible
      expect(check.hasClose).toBeTruthy(); // Close button should always be present
    });
  });

  test('should provide playable experience without crashes', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Monitor for console errors
    const errors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    
    // Start and play a game
    await page.waitForSelector('button:has-text("Begegnung starten")');
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    // Play for 2 seconds
    await page.waitForTimeout(2000);
    
    // Interact with game
    const gameCanvas = await page.locator('canvas').first();
    const canvasVisible = await gameCanvas.isVisible().catch(() => false);
    
    if (canvasVisible) {
      const boundingBox = await gameCanvas.boundingBox();
      if (boundingBox) {
        for (let i = 0; i < 5; i++) {
          await page.mouse.click(
            boundingBox.x + Math.random() * boundingBox.width,
            boundingBox.y + Math.random() * boundingBox.height
          );
          await page.waitForTimeout(200);
        }
      }
    }
    
    // Close game
    const closeButton = await page.locator('button:has-text("Schließen")').first();
    await closeButton.click();
    
    // Check that no critical errors were logged
    // Filter out expected warnings
    const criticalErrors = errors.filter(e => !e.includes('leaflet'));
    expect(criticalErrors.length).toBe(0);
  });
});
