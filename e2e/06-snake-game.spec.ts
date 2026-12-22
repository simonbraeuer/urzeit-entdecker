import { test, expect } from '@playwright/test';

test.describe('Snake Game - E2E Tests', () => {
  test('should load and display game interface', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=1');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Verify game is running
    const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
    expect(closeButton).toBeTruthy();
    
    // Close game
    await page.locator('button:has-text("Schließen")').click();
  });

  test('should respond to keyboard input', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=1');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Send input
    await page.keyboard.press('ArrowUp');
    await page.waitForTimeout(200);
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(200);
    
    // Verify game still active
    const gameActive = await page.locator('button:has-text("Schließen")').isVisible();
    expect(gameActive).toBeTruthy();
    
    // Close
    await page.locator('button:has-text("Schließen")').click();
  });

  test('should track score', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=1');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Check score display exists
    const scoreDisplay = await page.locator('text=Punkte:').isVisible();
    expect(scoreDisplay).toBeTruthy();
    
    // Close
    await page.locator('button:has-text("Schließen")').click();
  });

  test('should handle game closure', async ({ page }) => {
    await page.goto('/urzeit-entdecker?poi=1');
    
    // Start game
    await page.locator('button:has-text("Begegnung starten")').click();
    await page.waitForTimeout(500);
    
    // Close game
    await page.locator('button:has-text("Schließen")').click();
    await page.waitForTimeout(500);
    
    // Verify back to map
    const mapButtons = await page.locator('button:has-text("Begegnung starten")').count();
    expect(mapButtons).toBeGreaterThan(0);
  });
});
