import { test, expect } from "../fixtures/test.fixture";
import { HomePage } from "../pages/home.page";

test("Verify Homepage Displays Various Product Categories", async ({ page }) => {
  const homePage = new HomePage(page);

  // Arrange
  await homePage.open();

  // Assert
  await expect(homePage.fashionCategory).toBeVisible();
  await expect(homePage.mobilesCategory).toBeVisible();
  await expect(homePage.electronicsCategory).toBeVisible();
  await expect(homePage.beautyCategory).toBeVisible();
  await expect(homePage.homeCategory).toBeVisible();
  await expect(homePage.appliancesCategory).toBeVisible();
  await expect(homePage.toysBabyCategory).toBeVisible();
  await expect(homePage.foodHealthCategory).toBeVisible();
  await expect(homePage.autoAccessoriesCategory).toBeVisible();
  await expect(homePage.sportsFitnessCategory).toBeVisible();
  await expect(homePage.furnitureCategory).toBeVisible();
  await expect(homePage.booksCategory).toBeVisible();
  await expect(homePage.twoWheelersCategory).toBeVisible();
});
