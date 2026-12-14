import { Page } from 'playwright';
import { BasePage } from "./base.page";

export class PromotionPage extends BasePage {
  protected readonly path = '/';
  private searchBox;
  private productLink;
  private cartLink;
  private missingCartItemsText;

  constructor(protected readonly page: Page) {
    super(page);
    this.searchBox = page.getByRole('textbox', { name: 'Search for Products, Brands and More' });
    this.productLink = page.locator('div.lvJbLV.col-12-12:nth-of-type(2) > div.nZIRY7 > div:nth-of-type(1) > div.RGLWAk > a.pIpigb:nth-of-type(2)');
    this.cartLink = page.getByRole('link', { name: 'Cart' });
    this.missingCartItemsText = page.getByText('Missing Cart items?');
  }

  async open() {
    await this.page.goto(this.path);
  }

  async searchForPromotion() {
    await this.searchBox.fill('GHAR SOAPS Buy 3 at 699');
    await this.searchBox.press('Enter');
  }

  async selectProduct() {
    await this.productLink.click();
  }

  async addToCart() {
    await this.cartLink.click();
  }

  getCartLinkLocator() {
    return this.cartLink;
  }

  getMissingCartItemsText() {
    return this.missingCartItemsText;
  }
}
