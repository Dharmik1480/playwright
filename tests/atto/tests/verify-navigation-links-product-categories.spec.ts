import { test, expect } from "../fixtures/test.fixture";
import { HomePage } from "../pages/home.page";

test.describe('Verify Navigation Links to Product Categories on Homepage', () => {

  test('PRO-TC-2 — Verify Navigation Links to Product Categories on Homepage', async ({ page }) => {
    const homePage = new HomePage(page);

    // Go to Flipkart homepage
    await homePage.openFlipkartHomepage();

    // Wait for the Electonics category link to be visible
    await expect(homePage.isElectronicsCategoryLinkVisible()).toBeTruthy();

    // Close the login modal on the homepage
    await homePage.closeLoginModal();

    // Click the 'Electronics' navigation link
    await homePage.navigateAndClickElectronicsLink();

    // Assert the 'Electronics' heading is visible, indicating redirection to the category page
    await expect(homePage.getElectronicsHeading()).toBeVisible();
  });

});
