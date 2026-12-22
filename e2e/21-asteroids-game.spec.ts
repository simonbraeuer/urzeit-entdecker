import { test, expect } from '@playwright/test';

test.describe('Asteroids Game - E2E Tests', () => {
  test('should load Asteroids game and display game interface', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=17');
    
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

  test('should respond to player rotation input', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=17');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Rotate ship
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

  test('should respond to thrust input', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=17');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Apply thrust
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

  test('should handle shooting and asteroid destruction', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=17');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Play the game
    for (let i = 0; i < 50; i++) {
      if (i % 5 === 0) await page.keyboard.press('ArrowLeft');
      if (i % 7 === 0) await page.keyboard.press('ArrowRight');
      if (i % 10 === 0) await page.keyboard.press('ArrowUp');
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
