import { test, expect } from '@playwright/test';

test.describe('Minigame Gameplay and Scoring', () => {
  test('should start a game when clicking "Begegnung starten"', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Wait for app to load
    await page.waitForTimeout(2000);
    
    // Click the start game button
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    // Wait for game to load
    await page.waitForTimeout(2000);
    
    // Check that game is running (score should be visible)
    const scoreElement = await page.locator('text=Punkte');
    await expect(scoreElement).toBeVisible();
  });

  test('should display score during gameplay', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Wait and start game
    await page.waitForTimeout(2000);
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    // Wait for game to load
    await page.waitForTimeout(2000);
    
    // Check score display
    const scoreDisplay = await page.locator('text=Punkte').first();
    await expect(scoreDisplay).toBeVisible();
    
    const scoreText = await scoreDisplay.textContent();
    expect(scoreText).toMatch(/Punkte:\s*\d+/);
  });

  test('should handle game interaction via click', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    await page.waitForTimeout(2000);
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    // Wait for game to load
    await page.waitForTimeout(1500);
    
    // Verify game is running
    const scoreElement = await page.locator('text=Punkte');
    expect(await scoreElement.isVisible()).toBeTruthy();
  });

  test('should close game and return to map', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    await page.waitForTimeout(2000);
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    // Wait for close button
    await page.waitForTimeout(1500);
    
    // Click close button
    const closeButton = await page.locator('button:has-text("Schließen")').first();
    await closeButton.click();
    
    // Wait for panel to close
    await page.waitForTimeout(500);
    
    // Start button should be visible again
    const restartButton = await page.locator('button:has-text("Begegnung starten")').first();
    await expect(restartButton).toBeVisible();
  });
});
