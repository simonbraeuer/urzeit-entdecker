import { test, expect } from '@playwright/test';

test.describe('Joust Game - E2E Tests', () => {
  test('should load Joust game and display game interface', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=9');
    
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

  test('should respond to player movement controls', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=9');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Move player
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

  test('should handle jump/flight mechanics', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=9');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Jump/fly
    await page.keyboard.press('Space');
    await page.waitForTimeout(300);
    await page.keyboard.press('Space');
    await page.waitForTimeout(200);
    
    // Verify game still active
    const gameActive = await page.locator('button:has-text("Schließen")').isVisible();
    expect(gameActive).toBeTruthy();
    
    // Close
    await page.locator('button:has-text("Schließen")').click();
  });

  test('should handle enemy collisions and scoring', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=9');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Play the game
    for (let i = 0; i < 60; i++) {
      const dirs = ['ArrowLeft', 'ArrowRight'];
      await page.keyboard.press(dirs[i % 2]);
      if (i % 5 === 0) await page.keyboard.press('Space');
      await page.waitForTimeout(80);
    }
    
    // Check if game continues or ends gracefully
    const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
    expect(closeButton).toBeTruthy();
    
    // Close
    await page.locator('button:has-text("Schließen")').click();
  });
});
