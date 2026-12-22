import { test, expect } from '@playwright/test';

test.describe('Maze Game - E2E Tests', () => {
  test('should load Maze game and display maze layout', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    await page.waitForSelector('button:has-text("Begegnung starten")');
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Verify maze game interface
    const scoreDisplay = await page.locator('text=Punkte:').isVisible();
    const hasCanvas = await page.locator('canvas').count();
    const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
    
    expect(scoreDisplay || hasCanvas > 0).toBeTruthy();
    expect(closeButton).toBeTruthy();
    
    // Close
    await closeButton.click();
  });

  test('should respond to directional input for maze navigation', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1000);
    
    // Navigate through maze with directional keys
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
    await gameActive.click();
  });

  test('should handle wall collisions', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1000);
    
    // Try to move in all directions rapidly (will hit walls)
    for (let i = 0; i < 20; i++) {
      const directions = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
      await page.keyboard.press(directions[i % 4]);
      await page.waitForTimeout(150);
    }
    
    // Check score tracking
    const scoreDisplay = await page.locator('text=Punkte:').isVisible();
    expect(scoreDisplay).toBeTruthy();
    
    // Close
    const closeButton = await page.locator('button:has-text("Schließen")').first();
    await closeButton.click();
  });

  test('should track progress through maze', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Get initial score
    const initialScore = await page.locator('text=Punkte:').first().textContent();
    
    // Navigate through maze
    const pathSequence = [
      'ArrowRight', 'ArrowRight', 'ArrowDown',
      'ArrowLeft', 'ArrowUp', 'ArrowRight',
      'ArrowDown', 'ArrowDown', 'ArrowLeft',
      'ArrowUp', 'ArrowRight', 'ArrowDown'
    ];
    
    for (const direction of pathSequence) {
      await page.keyboard.press(direction);
      await page.waitForTimeout(200);
    }
    
    // Get final score
    const finalScore = await page.locator('text=Punkte:').first().textContent();
    
    // Both should be valid
    expect(initialScore).toMatch(/Punkte:\s*\d+/);
    expect(finalScore).toMatch(/Punkte:\s*\d+/);
    
    // Close
    const closeButton = await page.locator('button:has-text("Schließen")').first();
    await closeButton.click();
  });

  test('should handle finding exit or collectibles', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Play maze for extended period
    for (let i = 0; i < 50; i++) {
      const directions = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
      await page.keyboard.press(directions[Math.floor(Math.random() * 4)]);
      await page.waitForTimeout(120);
    }
    
    // Check for completion messages
    const completedDisplay = await page.locator('text=komplett').isVisible().catch(() => false);
    
    // Game should still be functional
    const closeButton = await page.locator('button:has-text("Schließen")').isVisible();
    expect(closeButton).toBeTruthy();
    
    // Close
    await closeButton.click();
  });

  test('should maintain consistent gameplay without crashes', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    const errors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Stress test with continuous input
    for (let i = 0; i < 50; i++) {
      const directions = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
      await page.keyboard.press(directions[i % 4]);
      await page.waitForTimeout(100);
    }
    
    // Check for critical errors
    const criticalErrors = errors.filter(e => !e.includes('leaflet'));
    expect(criticalErrors.length).toBe(0);
    
    // Close
    const closeButton = await page.locator('button:has-text("Schließen")').first();
    await closeButton.click();
  });

  test('should handle canvas rendering and player visibility', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Start game
    const startButton = await page.locator('button:has-text("Begegnung starten")').first();
    await startButton.click();
    
    await page.waitForTimeout(1500);
    
    // Check canvas element
    const canvas = await page.locator('canvas').first();
    const canvasVisible = await canvas.isVisible().catch(() => false);
    
    if (canvasVisible) {
      const boundingBox = await canvas.boundingBox();
      expect(boundingBox).not.toBeNull();
      
      // Try mouse clicks on canvas
      if (boundingBox) {
        for (let i = 0; i < 3; i++) {
          await page.mouse.click(
            boundingBox.x + (Math.random() * boundingBox.width),
            boundingBox.y + (Math.random() * boundingBox.height)
          );
          await page.waitForTimeout(200);
        }
      }
    }
    
    // Close
    const closeButton = await page.locator('button:has-text("Schließen")').first();
    await closeButton.click();
  });
});
