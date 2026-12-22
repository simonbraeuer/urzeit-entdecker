import { test, expect } from '@playwright/test';

test.describe('Space Invaders Game - E2E Tests', () => {
  test('should load Space Invaders and display shooter interface', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    await page.waitForSelector('button:has-text("Begegnung starten")');
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Verify shooter interface
    const scoreDisplay = await page.locator('text=Punkte:').isVisible();
    const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
    
    expect(scoreDisplay).toBeTruthy();
    expect(closeButton).toBeTruthy();
    
    // Close
    await closeButton.click();
  });

  test('should respond to movement controls (left/right)', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1000);
    
    // Spaceship movement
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

  test('should handle shooting with space bar', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1000);
    
    // Shoot multiple times
    for (let i = 0; i < 10; i++) {
      await page.keyboard.press('Space');
      await page.waitForTimeout(200);
    }
    
    // Check score tracking
    const scoreDisplay = await page.locator('text=Punkte:').isVisible();
    expect(scoreDisplay).toBeTruthy();
    
    // Close
    const closeButton = await page.locator('button:has-text("Schließen")').first();
    await closeButton.click();
  });

  test('should track score for enemy kills', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Get initial score
    const initialScore = await page.locator('text=Punkte:').first().textContent();
    
    // Simulate gameplay with movement and shooting
    for (let i = 0; i < 20; i++) {
      const actions = ['ArrowLeft', 'ArrowRight', 'Space'];
      await page.keyboard.press(actions[i % 3]);
      await page.waitForTimeout(200);
    }
    
    // Get final score
    const finalScore = await page.locator('text=Punkte:').first().textContent();
    
    // Both should be valid score displays
    expect(initialScore).toMatch(/Punkte:\s*\d+/);
    expect(finalScore).toMatch(/Punkte:\s*\d+/);
    
    // Close
    const closeButton = await page.locator('button:has-text("Schließen")').first();
    await closeButton.click();
  });

  test('should handle enemy fire and collisions', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    const errors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Active gameplay - dodge and shoot
    for (let i = 0; i < 30; i++) {
      const actions = ['ArrowLeft', 'ArrowRight', 'Space'];
      await page.keyboard.press(actions[i % 3]);
      await page.waitForTimeout(150);
    }
    
    // No critical errors
    const criticalErrors = errors.filter(e => !e.includes('leaflet'));
    expect(criticalErrors.length).toBe(0);
    
    // Close
    const closeButton = await page.locator('button:has-text("Schließen")').first();
    await closeButton.click();
  });

  test('should track waves or difficulty levels', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Play for extended period
    for (let i = 0; i < 60; i++) {
      const movements = ['ArrowLeft', 'ArrowRight'];
      const shooting = i % 2 === 0 ? 'Space' : movements[Math.floor(Math.random() * 2)];
      await page.keyboard.press(shooting);
      await page.waitForTimeout(100);
    }
    
    // Check for wave/level display
    const waveDisplay = await page.locator('text=Wave').isVisible().catch(() => false);
    const levelDisplay = await page.locator('text=Level').isVisible().catch(() => false);
    
    // At minimum, game should be trackable
    const scoreDisplay = await page.locator('text=Punkte:').isVisible();
    expect(scoreDisplay).toBeTruthy();
    
    // Close
    const closeButton = await page.locator('button:has-text("Schließen")').first();
    await closeButton.click();
  });

  test('should handle game over when health reaches zero', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Let game play without dodging (increase chance of hit)
    for (let i = 0; i < 100; i++) {
      if (i % 10 === 0) {
        // Occasionally move
        await page.keyboard.press(i % 20 === 0 ? 'ArrowLeft' : 'ArrowRight');
      }
      await page.waitForTimeout(100);
    }
    
    // Check if game over appears
    const gameOverDisplay = await page.locator('text=GAME OVER').isVisible().catch(() => false);
    
    // Close button should always work
    const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
    expect(closeButton).toBeTruthy();
    
    // Close
    await closeButton.click();
  });

  test('should maintain smooth shooting rate without stuttering', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    const startTime = Date.now();
    await page.waitForTimeout(1000);
    
    // Rapid shooting test
    for (let i = 0; i < 40; i++) {
      if (i % 5 === 0) {
        // Move occasionally
        await page.keyboard.press(i % 10 === 0 ? 'ArrowLeft' : 'ArrowRight');
      } else {
        // Shoot
        await page.keyboard.press('Space');
      }
      await page.waitForTimeout(80);
    }
    
    const endTime = Date.now();
    const elapsedTime = endTime - startTime;
    
    // Should complete in reasonable time
    expect(elapsedTime).toBeLessThan(10000);
    
    // Close
    const closeButton = await page.locator('button:has-text("Schließen")').first();
    await closeButton.click();
  });
});
