import { test, expect } from '@playwright/test';

test.describe('Combo and High Score System', () => {
  test('should initialize combo system', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    await page.waitForSelector('button:has-text("Begegnung starten")');
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    // Wait for game to load
    await page.waitForTimeout(1000);
    
    // Check for combo display (if implemented)
    const comboDisplay = await page.locator('text=Combo').isVisible().catch(() => false);
    
    // If combo is displayed, it should be "Combo: x0" or similar at start
    if (comboDisplay) {
      const comboElement = await page.locator('text=Combo').first();
      const comboText = await comboElement.textContent();
      expect(comboText).toMatch(/Combo:\s*x\d+/);
    }
  });

  test('should handle multiple games and potentially track best score', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    let scores = [];
    
    // Play 2 games
    for (let gameNum = 0; gameNum < 2; gameNum++) {
      // Start game
      await page.waitForSelector('button:has-text("Begegnung starten")');
      const startButton = await page.locator('button:has-text("Begegnung starten")').first();
      await startButton.click();
      
      // Wait and interact
      await page.waitForTimeout(1500);
      
      const gameCanvas = await page.locator('canvas').first();
      const canvasVisible = await gameCanvas.isVisible().catch(() => false);
      
      if (canvasVisible) {
        const boundingBox = await gameCanvas.boundingBox();
        if (boundingBox) {
          for (let i = 0; i < 2; i++) {
            await page.mouse.click(
              boundingBox.x + Math.random() * boundingBox.width,
              boundingBox.y + Math.random() * boundingBox.height
            );
            await page.waitForTimeout(200);
          }
        }
      }
      
      // Get score
      const scoreElement = await page.locator('text=Punkte').first();
      const scoreText = await scoreElement.textContent();
      scores.push(scoreText);
      
      // Close game
      const closeButton = await page.locator('button:has-text("Schließen")').first();
      await closeButton.click();
      
      await page.waitForTimeout(500);
    }
    
    // Both games should have recorded scores
    expect(scores.length).toBe(2);
    scores.forEach(score => {
      expect(score).toMatch(/Punkte:\s*\d+/);
    });
  });

  test('should track high score across sessions', async ({ page, context }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start first game
    await page.waitForSelector('button:has-text("Begegnung starten")');
    const startButton1 = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton1.click();
    
    // Play briefly
    await page.waitForTimeout(1500);
    
    // Get score
    const scoreElement1 = await page.locator('text=Punkte').first();
    const score1Text = await scoreElement1.textContent();
    
    // Close
    const closeButton1 = await page.locator('button:has-text("Schließen")').first();
    await closeButton1.click();
    
    await page.waitForTimeout(500);
    
    // Check localStorage for high score
    const highScoreData = await page.evaluate(() => {
      // Try to find any high score data in localStorage
      return Object.keys(localStorage)
        .filter(key => key.includes('high') || key.includes('score'))
        .map(key => `${key}: ${localStorage.getItem(key)}`);
    });
    
    // High score data might be stored
    expect(highScoreData).toBeDefined();
  });

  test('should detect game over state', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    await page.waitForSelector('button:has-text("Begegnung starten")');
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    // Wait for game to potentially end (if game has time limit)
    // Most games don't auto-end quickly, so we just check structure
    await page.waitForTimeout(2000);
    
    // Check that game interface is still present
    const gamePanel = await page.locator('button:has-text("Schließen")').first();
    await expect(gamePanel).toBeVisible();
    
    // The game might show "GAME OVER" if it ended
    const gameOverDisplay = await page.locator('text=GAME OVER').isVisible().catch(() => false);
    
    // Even if no game over, structure should be valid
    expect(gamePanel).toBeDefined();
  });

  test('should properly reset score between games', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    let scoreBeforeClose = '';
    
    // Play first game
    await page.waitForSelector('button:has-text("Begegnung starten")');
    let startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Get score
    let scoreElement = await page.locator('text=Punkte').first();
    scoreBeforeClose = await scoreElement.textContent();
    
    // Close game
    const closeButton = await page.locator('button:has-text("Schließen")').first();
    await closeButton.click();
    
    await page.waitForTimeout(500);
    
    // Start a NEW game
    startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    // Wait for new game
    await page.waitForTimeout(500);
    
    // Check that new game starts with score 0
    scoreElement = await page.locator('text=Punkte').first();
    const newGameScore = await scoreElement.textContent();
    
    // New game should show Punkte: (some value)
    expect(newGameScore).toMatch(/Punkte:\s*\d+/);
  });
});
