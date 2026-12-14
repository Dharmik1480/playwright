import { test, expect } from "../../fixtures/test.fixture";
import { PromotionPage } from "../../pages/promotion.page";

// This spec verifies the 'Add to Cart' functionality on the 'Buy 3 at 699' promotional page.
test('PRO-TC-3: Verify Add to Cart functionality on Buy 3 at 699 page', async ({ page }) => {
    const promotionPage = new PromotionPage(page);
    await promotionPage.open();
    await promotionPage.searchForPromotion();
    await promotionPage.selectProduct();
    await promotionPage.addToCart();

    // Assert that the "Cart" link is visible to confirm product addition
    await expect(promotionPage.getCartLinkLocator()).toBeVisible();

    // Verify the current page is the Cart page and 'Missing Cart items?' text is present
    await expect(page).toHaveURL(/.*cart/);
    await expect(promotionPage.getMissingCartItemsText()).toBeVisible();
});
