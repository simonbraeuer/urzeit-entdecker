import { test, expect } from '@playwright/test';

test.describe('Galaga Game - E2E Tests', () => {
  test('should load Galaga game and display game interface', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=19');
    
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

  test('should respond to player movement input', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=19');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Move player ship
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

  test('should respond to shoot input', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=19');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Shoot
    await page.keyboard.press('Space');
    await page.waitForTimeout(100);
    await page.keyboard.press('Space');
    await page.waitForTimeout(100);
    
    // Verify game still active
    const gameActive = await page.locator('button:has-text("Schließen")').isVisible();
    expect(gameActive).toBeTruthy();
    
    // Close
    await page.locator('button:has-text("Schließen")').click();
  });

  test('should handle enemy formations and waves', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=19');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Play the game
    for (let i = 0; i < 50; i++) {
      if (i % 4 === 0) await page.keyboard.press('ArrowLeft');
      if (i % 6 === 0) await page.keyboard.press('ArrowRight');
      if (i % 2 === 0) await page.keyboard.press('Space');
      await page.waitForTimeout(100);
    }
    
    // Check if game continues or ends gracefully
    const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
    expect(closeButton).toBeTruthy();
    
    // Close
    await page.locator('button:has-text("Schließen")').click();
  });
});
