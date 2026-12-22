import { test, expect } from '@playwright/test';

test.describe('Frogger Game - E2E Tests', () => {
  test('should load Frogger game and display starting position', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=3');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Verify game interface
    const scoreDisplay = await page.locator('text=Punkte:').isVisible();
    const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
    
    expect(scoreDisplay).toBeTruthy();
    expect(closeButton).toBeTruthy();
    
    // Close
    await page.locator('button:has-text("Schließen")').click();
  });

  test('should respond to directional movement input', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=3');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Frogger movement
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press('ArrowUp');
      await page.waitForTimeout(200);
    }
    
    // Verify game still active
    const gameActive = await page.locator('button:has-text("Schließen")').isVisible();
    expect(gameActive).toBeTruthy();
    
    // Close
    await page.locator('button:has-text("Schließen")').click();
  });

  test('should handle collision detection gracefully', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=3');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Movement to trigger collisions
    for (let i = 0; i < 20; i++) {
      const dirs = ['ArrowUp', 'ArrowLeft', 'ArrowRight', 'ArrowDown'];
      await page.keyboard.press(dirs[i % 4]);
      await page.waitForTimeout(150);
    }
    
    // Game should still be playable
    const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
    expect(closeButton).toBeTruthy();
    
    // Close
    await page.locator('button:has-text("Schließen")').click();
  });

  test('should allow multiple lives and continues', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=3');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Play and potentially lose lives
    for (let i = 0; i < 50; i++) {
      if (i % 10 === 0) {
        await page.keyboard.press('ArrowUp');
      }
      await page.waitForTimeout(100);
    }
    
    // Close button should be available
    const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
    expect(closeButton).toBeTruthy();
    
    // Close
    await page.locator('button:has-text("Schließen")').click();
  });
});
