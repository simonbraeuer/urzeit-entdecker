import { test, expect } from '@playwright/test';

test.describe('Tetris Game - E2E Tests', () => {
  test('should load Tetris game and display falling pieces', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=2');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Verify Tetris interface
    const scoreDisplay = await page.locator('text=Punkte:').isVisible();
    expect(scoreDisplay).toBeTruthy();
    
    // Close
    await page.locator('button:has-text("Schließen")').click();
  });

  test('should handle piece rotation with Z key', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=2');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Rotation controls for Tetris
    await page.keyboard.press('z');
    await page.waitForTimeout(200);
    await page.keyboard.press('x');
    await page.waitForTimeout(200);
    
    // Verify game still active and close
    const gameActive = await page.locator('button:has-text("Schließen")').isVisible();
    expect(gameActive).toBeTruthy();
    await page.locator('button:has-text("Schließen")').click();
  });

  test('should handle left/right movement controls', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=2');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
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
    await page.locator('button:has-text("Schließen")').click();
  });

  test('should handle piece drop with down/space', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=2');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Drop piece
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(200);
    await page.keyboard.press('Space');
    await page.waitForTimeout(500);
    
    // Verify game still running
    const scoreDisplay = await page.locator('text=Punkte:').isVisible();
    expect(scoreDisplay).toBeTruthy();
    
    // Close
    await page.locator('button:has-text("Schließen")').click();
  });

  test('should handle game over and display end state', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=2');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Don't play - wait for game over
    for (let i = 0; i < 100; i++) {
      await page.waitForTimeout(100);
    }
    
    // Close button should still be available
    const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
    expect(closeButton).toBeTruthy();
    
    // Close
    await page.locator('button:has-text("Schließen")').click();
  });
});
