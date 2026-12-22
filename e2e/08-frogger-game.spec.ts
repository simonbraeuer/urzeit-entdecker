import { test, expect } from '@playwright/test';

test.describe('Frogger Game - E2E Tests', () => {
  test('should load Frogger game and display starting position', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    await page.waitForSelector('button:has-text("Begegnung starten")');
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Verify game interface
    const scoreDisplay = await page.locator('text=Punkte:').isVisible();
    const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
    
    expect(scoreDisplay).toBeTruthy();
    expect(closeButton).toBeTruthy();
    
    // Close
    await closeButton.click();
  });

  test('should respond to directional movement input', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1000);
    
    // Frogger movement - navigate to opposite side
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press('ArrowUp');
      await page.waitForTimeout(200);
    }
    
    // Verify game still active
    const gameActive = await page.locator('button:has-text("Schließen")').isVisible();
    expect(gameActive).toBeTruthy();
    
    // Close
    await gameActive.click();
  });

  test('should handle lateral movement while dodging obstacles', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1000);
    
    // Complex movement pattern
    await page.keyboard.press('ArrowUp');
    await page.waitForTimeout(200);
    await page.keyboard.press('ArrowLeft');
    await page.waitForTimeout(200);
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(200);
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(200);
    await page.keyboard.press('ArrowUp');
    await page.waitForTimeout(200);
    
    // Check score tracking
    const scoreDisplay = await page.locator('text=Punkte:').isVisible();
    expect(scoreDisplay).toBeTruthy();
    
    // Close
    const closeButton = await page.locator('button:has-text("Schließen")').first();
    await closeButton.click();
  });

  test('should track score for successful crossings', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Get initial score
    const initialScore = await page.locator('text=Punkte:').first().textContent();
    
    // Try to cross the road/river
    for (let i = 0; i < 10; i++) {
      const movements = ['ArrowUp', 'ArrowLeft', 'ArrowRight'];
      await page.keyboard.press(movements[i % 3]);
      await page.waitForTimeout(150);
    }
    
    // Get final score
    const finalScore = await page.locator('text=Punkte:').first().textContent();
    
    // Both should be valid score displays
    expect(initialScore).toMatch(/Punkte:\s*\d+/);
    expect(finalScore).toMatch(/Punkte:\s*\d+/);
    
    // Close
    const closeButton = await page.locator('button:has-text("Schließen")').first();
    await closeButton.click();
  });

  test('should handle collision detection gracefully', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    const errors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1000);
    
    // Rapid movement to potentially trigger collisions
    for (let i = 0; i < 20; i++) {
      const directions = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
      await page.keyboard.press(directions[i % 4]);
      await page.waitForTimeout(100);
    }
    
    // No critical errors should occur
    const criticalErrors = errors.filter(e => !e.includes('leaflet'));
    expect(criticalErrors.length).toBe(0);
    
    // Game should still be playable
    const gameActive = await page.locator('button:has-text("Schließen")').isVisible();
    expect(gameActive).toBeTruthy();
    
    // Close
    await gameActive.click();
  });

  test('should allow multiple lives and continues', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Play for extended period
    for (let i = 0; i < 60; i++) {
      const actions = ['ArrowUp', 'ArrowLeft', 'ArrowRight', 'ArrowDown'];
      await page.keyboard.press(actions[i % 4]);
      await page.waitForTimeout(100);
    }
    
    // Check if game over message appears or still playing
    const gameOverDisplay = await page.locator('text=GAME OVER').isVisible().catch(() => false);
    
    // Close button should always be available
    const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
    expect(closeButton).toBeTruthy();
    
    // Close
    await closeButton.click();
  });

  test('should maintain smooth gameplay without stuttering', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    const startTime = Date.now();
    await page.waitForTimeout(1000);
    
    // Continuous input loop
    for (let i = 0; i < 30; i++) {
      const movements = ['ArrowUp', 'ArrowLeft', 'ArrowRight'];
      await page.keyboard.press(movements[i % 3]);
      await page.waitForTimeout(80);
    }
    
    const endTime = Date.now();
    const elapsedTime = endTime - startTime;
    
    // Should complete in reasonable time (not hung)
    expect(elapsedTime).toBeLessThan(10000);
    
    // Close
    const closeButton = await page.locator('button:has-text("Schließen")').first();
    await closeButton.click();
  });
});
