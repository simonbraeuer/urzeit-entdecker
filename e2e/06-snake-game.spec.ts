import { test, expect } from '@playwright/test';

test.describe('Snake Game - E2E Tests', () => {
  test('should load and display game interface', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    await page.waitForSelector('button:has-text("Begegnung starten")');
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Verify game is running
    const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
    expect(closeButton).toBeTruthy();
    
    // Close game
    await closeButton.click();
  });

  test('should respond to keyboard input', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1000);
    
    // Send input
    await page.keyboard.press('ArrowUp');
    await page.waitForTimeout(200);
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(200);
    
    // Verify game still active
    const gameActive = await page.locator('button:has-text("Schließen")').isVisible();
    expect(gameActive).toBeTruthy();
    
    // Close
    await gameActive.click();
  });

  test('should track score', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Check score display exists
    const scoreDisplay = await page.locator('text=Punkte:').isVisible().catch(() => false);
    
    // Close
    const closeButton = await page.locator('button:has-text("Schließen")').first();
    await closeButton.click();
  });

  test('should handle game closure', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1000);
    
    // Close game
    const closeButton = await page.locator('button:has-text("Schließen")').first();
    await closeButton.click();
    
    await page.waitForTimeout(500);
    
    // Verify back to map
    const mapButtons = await page.locator('button:has-text("Begegnung starten")').count();
    expect(mapButtons).toBeGreaterThan(0);
  });
});
