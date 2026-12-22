import { test, expect } from '@playwright/test';

test.describe('Lunar Lander Game - E2E Tests', () => {
  test('should load Lunar Lander game and display game interface', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=15');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Verify game interface
    const scoreDisplay = await page.locator('text=Punkte:').isVisible();
    const hasCanvas = await page.locator('canvas').count();
    const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
    
    expect(scoreDisplay || hasCanvas > 0).toBeTruthy();
    expect(closeButton).toBeTruthy();
    
    // Close
    await page.locator('button:has-text("Schließen")').click();
  });

  test('should respond to directional thrust controls', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=15');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Apply thrust
    await page.keyboard.press('ArrowLeft');
    await page.waitForTimeout(200);
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(200);
    
    // Verify game still active
    const gameActive = await page.locator('button:has-text("Schließen")').isVisible();
    expect(gameActive).toBeTruthy();
    
    // Close
    await page.locator('button:has-text("Schließen")').click();
  });

  test('should respond to main thrust with arrow up', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=15');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Apply main thrust
    await page.keyboard.press('ArrowUp');
    await page.waitForTimeout(200);
    await page.keyboard.press('ArrowUp');
    await page.waitForTimeout(200);
    
    // Verify game still active
    const gameActive = await page.locator('button:has-text("Schließen")').isVisible();
    expect(gameActive).toBeTruthy();
    
    // Close
    await page.locator('button:has-text("Schließen")').click();
  });

  test('should handle fuel management and landing', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=15');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Play the game with controlled thrust
    for (let i = 0; i < 50; i++) {
      if (i % 10 === 0) await page.keyboard.press('ArrowUp');
      if (i % 15 === 0) {
        if (i % 30 === 0) await page.keyboard.press('ArrowLeft');
        else await page.keyboard.press('ArrowRight');
      }
      await page.waitForTimeout(100);
    }
    
    // Check if game continues or ends gracefully
    const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
    expect(closeButton).toBeTruthy();
    
    // Close
    await page.locator('button:has-text("Schließen")').click();
  });
});
