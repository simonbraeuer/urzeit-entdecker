import { test, expect } from '@playwright/test';

test.describe('POI Navigation and Game Start', () => {
  test('should load app and display content', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Wait for app to load
    await page.waitForTimeout(2000);
    
    // Check that the title is visible
    const title = await page.locator('strong').first();
    await expect(title).toContainText('Urzeit-Entdecker');
  });

  test('should display first POI info when page loads', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Wait for POI info panel
    await page.waitForTimeout(2000);
    
    // Check that museum name is displayed
    const poiName = await page.locator('text=Urzeitmuseum Nussdorf-Traisental').first();
    await expect(poiName).toBeVisible();
    
    // Check for start game button
    const startButton = await page.locator('button:has-text("Begegnung starten")');
    await expect(startButton).toBeVisible();
  });

  test('should show start game button in POI panel', async ({ page }) => {
    await page.goto('/urzeit-entdecker');
    
    // Wait for button to be visible
    await page.waitForTimeout(2000);
    const startButtons = await page.locator('button:has-text("Begegnung starten")');
    expect(await startButtons.count()).toBeGreaterThan(0);
  });
});
