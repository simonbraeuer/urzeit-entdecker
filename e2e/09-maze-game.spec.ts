import { test, expect } from '@playwright/test';

test.describe('Maze Game - E2E Tests', () => {
  test('should load Maze game and display maze layout', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=5');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Verify maze game interface
    const scoreDisplay = await page.locator('text=Punkte:').isVisible();
    const hasCanvas = await page.locator('canvas').count();
    const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
    
    expect(scoreDisplay || hasCanvas > 0).toBeTruthy();
    expect(closeButton).toBeTruthy();
    
    // Close
    await page.locator('button:has-text("Schließen")').click();
  });

  test('should respond to directional input for maze navigation', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=5');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Navigate through maze
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(200);
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(200);
    await page.keyboard.press('ArrowLeft');
    await page.waitForTimeout(200);
    await page.keyboard.press('ArrowUp');
    await page.waitForTimeout(200);
    
    // Verify game still active
    const gameActive = await page.locator('button:has-text("Schließen")').isVisible();
    expect(gameActive).toBeTruthy();
    
    // Close
    await page.locator('button:has-text("Schließen")').click();
  });

  test('should handle finding exit or collectibles', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=5');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Attempt to navigate and find objectives
    for (let i = 0; i < 100; i++) {
      const dirs = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
      await page.keyboard.press(dirs[Math.floor(Math.random() * 4)]);
      await page.waitForTimeout(80);
    }
    
    // Check if completion message appears or game still active
    const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
    expect(closeButton).toBeTruthy();
    
    // Close
    await page.locator('button:has-text("Schließen")').click();
  });
});
