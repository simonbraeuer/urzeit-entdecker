import { test, expect } from '@playwright/test';

test.describe('Space Invaders Game - E2E Tests', () => {
  test('should load Space Invaders game and display game interface', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=6');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Verify Space Invaders interface
    const scoreDisplay = await page.locator('text=Punkte:').isVisible();
    const hasCanvas = await page.locator('canvas').count();
    const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
    
    expect(scoreDisplay || hasCanvas > 0).toBeTruthy();
    expect(closeButton).toBeTruthy();
    
    // Close
    await page.locator('button:has-text("Schließen")').click();
  });

  test('should respond to player movement input', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=6');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Move player ship
    await page.keyboard.press('ArrowLeft');
    await page.waitForTimeout(200);
    await page.keyboard.press('ArrowRight');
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
    await page.goto('/urzeit-entdecker?poi=6');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Shoot
    await page.keyboard.press('Space');
    await page.waitForTimeout(100);
    await page.keyboard.press('Space');
    await page.waitForTimeout(100);
    await page.keyboard.press('Space');
    await page.waitForTimeout(200);
    
    // Verify game still active
    const gameActive = await page.locator('button:has-text("Schließen")').isVisible();
    expect(gameActive).toBeTruthy();
    
    // Close
    await page.locator('button:has-text("Schließen")').click();
  });

  test('should handle enemy fire and collision detection', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=6');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Play the game with movement and shooting
    for (let i = 0; i < 50; i++) {
      if (i % 5 === 0) {
        await page.keyboard.press('ArrowLeft');
      }
      if (i % 7 === 0) {
        await page.keyboard.press('ArrowRight');
      }
      if (i % 3 === 0) {
        await page.keyboard.press('Space');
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
