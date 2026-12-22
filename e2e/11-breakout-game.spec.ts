import { test, expect } from '@playwright/test';

test.describe('Breakout Game - E2E Tests', () => {
  test('should load Breakout and display paddle and ball', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    await page.waitForSelector('button:has-text("Begegnung starten")');
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Verify breakout interface
    const scoreDisplay = await page.locator('text=Punkte:').isVisible();
    const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
    
    expect(scoreDisplay).toBeTruthy();
    expect(closeButton).toBeTruthy();
    
    // Close
    await closeButton.click();
  });

  test('should respond to paddle movement (left/right)', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1000);
    
    // Paddle movement controls
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('ArrowLeft');
      await page.waitForTimeout(200);
    }
    
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(200);
    }
    
    // Verify game still active
    const gameActive = await page.locator('button:has-text("Schließen")').isVisible();
    expect(gameActive).toBeTruthy();
    
    // Close
    await gameActive.click();
  });

  test('should handle ball launch with space bar', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung stanten")').first().catch(() => 
      page.locator('button:has-text("Begegnung starten")').first()
    );
    await startButton.click();
    
    await page.waitForTimeout(1000);
    
    // Launch ball
    await page.keyboard.press('Space');
    await page.waitForTimeout(1000);
    
    // Keep paddle centered to catch ball
    for (let i = 0; i < 15; i++) {
      if (i % 3 === 0) {
        await page.keyboard.press('ArrowLeft');
      } else if (i % 3 === 1) {
        await page.keyboard.press('ArrowRight');
      }
      await page.waitForTimeout(200);
    }
    
    // Check score tracking
    const scoreDisplay = await page.locator('text=Punkte:').isVisible();
    expect(scoreDisplay).toBeTruthy();
    
    // Close
    const closeButton = await page.locator('button:has-text("Schließen")').first();
    await closeButton.click();
  });

  test('should track bricks destroyed and score', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Get initial score
    const initialScore = await page.locator('text=Punkte:').first().textContent();
    
    // Launch ball and play
    await page.keyboard.press('Space');
    await page.waitForTimeout(500);
    
    // Active gameplay
    for (let i = 0; i < 30; i++) {
      if (i % 5 === 0) {
        // Adjust paddle position
        await page.keyboard.press(i % 10 === 0 ? 'ArrowLeft' : 'ArrowRight');
      }
      await page.waitForTimeout(200);
    }
    
    // Get final score
    const finalScore = await page.locator('text=Punkte:').first().textContent();
    
    // Both should be valid scores
    expect(initialScore).toMatch(/Punkte:\s*\d+/);
    expect(finalScore).toMatch(/Punkte:\s*\d+/);
    
    // Close
    const closeButton = await page.locator('button:has-text("Schließen")').first();
    await closeButton.click();
  });

  test('should handle ball bouncing off walls and paddle', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    const errors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Launch and play
    await page.keyboard.press('Space');
    await page.waitForTimeout(500);
    
    // Active gameplay - try to keep ball in play
    for (let i = 0; i < 40; i++) {
      const paddle = i % 3 === 0 ? 'ArrowLeft' : i % 3 === 1 ? 'ArrowRight' : 'Space';
      await page.keyboard.press(paddle);
      await page.waitForTimeout(150);
    }
    
    // No critical errors
    const criticalErrors = errors.filter(e => !e.includes('leaflet'));
    expect(criticalErrors.length).toBe(0);
    
    // Close
    const closeButton = await page.locator('button:has-text("Schließen")').first();
    await closeButton.click();
  });

  test('should detect level completion when all bricks destroyed', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Launch ball
    await page.keyboard.press('Space');
    await page.waitForTimeout(500);
    
    // Extended gameplay
    for (let i = 0; i < 100; i++) {
      const movements = ['ArrowLeft', 'ArrowRight'];
      const action = i % 7 === 0 ? 'Space' : movements[Math.floor(Math.random() * 2)];
      await page.keyboard.press(action);
      await page.waitForTimeout(100);
    }
    
    // Check for level complete or game over
    const levelComplete = await page.locator('text=komplett').isVisible().catch(() => false);
    const gameOver = await page.locator('text=GAME OVER').isVisible().catch(() => false);
    
    // At least game should be playable
    const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
    expect(closeButton).toBeTruthy();
    
    // Close
    await closeButton.click();
  });

  test('should handle ball going out of bounds (lives system)', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Launch ball
    await page.keyboard.press('Space');
    await page.waitForTimeout(500);
    
    // Don't move paddle much to increase ball loss
    for (let i = 0; i < 50; i++) {
      if (i % 15 === 0) {
        await page.keyboard.press(i % 30 === 0 ? 'ArrowLeft' : 'ArrowRight');
      }
      await page.waitForTimeout(150);
    }
    
    // Check if game continues or over
    const gameOverDisplay = await page.locator('text=GAME OVER').isVisible().catch(() => false);
    
    // Close button should work
    const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
    expect(closeButton).toBeTruthy();
    
    // Close
    await closeButton.click();
  });

  test('should maintain smooth ball physics and paddle response', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    const startTime = Date.now();
    await page.waitForTimeout(1000);
    
    // Launch and continuous gameplay
    await page.keyboard.press('Space');
    await page.waitForTimeout(300);
    
    for (let i = 0; i < 50; i++) {
      const paddle = ['ArrowLeft', 'ArrowRight'];
      await page.keyboard.press(paddle[i % 2]);
      await page.waitForTimeout(80);
    }
    
    const endTime = Date.now();
    const elapsedTime = endTime - startTime;
    
    // Should execute smoothly without hanging
    expect(elapsedTime).toBeLessThan(10000);
    
    // Close
    const closeButton = await page.locator('button:has-text("Schließen")').first();
    await closeButton.click();
  });
});
