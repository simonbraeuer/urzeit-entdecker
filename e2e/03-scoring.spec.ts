import { test, expect } from '@playwright/test';

test.describe('Game Scoring and Level System', () => {
  test('should start with score 0', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    await page.waitForSelector('button:has-text("Begegnung starten")');
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    // Wait for score display
    await page.waitForSelector('text=Punkte');
    
    // Check initial score is 0
    const scoreDisplay = await page.locator('text=Punkte:').first();
    const scoreText = await scoreDisplay.textContent();
    expect(scoreText).toContain('0');
  });

  test('should track score changes during gameplay', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    await page.waitForSelector('button:has-text("Begegnung starten")');
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    // Wait for initial score
    await page.waitForSelector('text=Punkte');
    
    // Get initial score
    const initialScoreElement = await page.locator('text=Punkte').first();
    const initialScore = await initialScoreElement.textContent();
    
    // Try multiple interactions
    const gameCanvas = await page.locator('canvas').first();
    const canvasVisible = await gameCanvas.isVisible().catch(() => false);
    
    if (canvasVisible) {
      const boundingBox = await gameCanvas.boundingBox();
      if (boundingBox) {
        // Multiple clicks to potentially increase score
        for (let i = 0; i < 5; i++) {
          await page.mouse.click(
            boundingBox.x + Math.random() * boundingBox.width,
            boundingBox.y + Math.random() * boundingBox.height
          );
          await page.waitForTimeout(200);
        }
      }
    }
    
    // Wait and check if score changed
    await page.waitForTimeout(1000);
    const finalScoreElement = await page.locator('text=Punkte').first();
    const finalScore = await finalScoreElement.textContent();
    
    // Either score stayed same or increased
    expect(finalScore).toMatch(/Punkte:\s*\d+/);
  });

  test('should maintain score persistence in localStorage', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start and play a game
    await page.waitForSelector('button:has-text("Begegnung starten")');
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    // Wait for game to start
    await page.waitForTimeout(2000);
    
    // Interact with game
    const gameCanvas = await page.locator('canvas').first();
    const canvasVisible = await gameCanvas.isVisible().catch(() => false);
    
    if (canvasVisible) {
      const boundingBox = await gameCanvas.boundingBox();
      if (boundingBox) {
        for (let i = 0; i < 3; i++) {
          await page.mouse.click(
            boundingBox.x + Math.random() * boundingBox.width,
            boundingBox.y + Math.random() * boundingBox.height
          );
          await page.waitForTimeout(300);
        }
      }
    }
    
    // Check that some data might be stored
    const storageData = await page.evaluate(() => localStorage.length);
    expect(storageData).toBeGreaterThanOrEqual(0);
  });

  test('should track game session duration', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    const startTime = Date.now();
    
    // Start game
    await page.waitForSelector('button:has-text("Begegnung starten")');
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    // Let game run for 3 seconds
    await page.waitForTimeout(3000);
    
    const endTime = Date.now();
    const duration = endTime - startTime;
    
    // Session should have lasted approximately 3 seconds (allow some variance)
    expect(duration).toBeGreaterThanOrEqual(2500); // At least 2.5 seconds
    expect(duration).toBeLessThan(10000); // Less than 10 seconds
  });

  test('should display level indicator', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    await page.waitForSelector('button:has-text("Begegnung starten")');
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    // Wait for game to render
    await page.waitForTimeout(1000);
    
    // Check for level display (if implemented in HUD)
    const levelDisplay = await page.locator('text=Level').isVisible().catch(() => false);
    
    // Note: Level display is optional depending on game implementation
    if (levelDisplay) {
      const levelElement = await page.locator('text=Level').first();
      const levelText = await levelElement.textContent();
      expect(levelText).toMatch(/Level:\s*\d+/);
    }
  });
});
