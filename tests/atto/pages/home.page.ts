import { Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class HomePage extends BasePage {
  readonly path = "https://www.flipkart.com";

  constructor(protected readonly page: Page) {
    super(page);
  }

  private get electronicsCategoryLinkLocator() {
    return this.page.getByRole('link', { name: 'Electronics' });
  }

  private get closeModalButton() {
    return this.page.getByRole('button', { name: '✕' });
  }

  private get electronicsHeadingLocator() {
    return this.page.getByRole('heading', { name: 'Electronics' });
  }

  async openFlipkartHomepage() {
    await this.page.goto(this.path);
  }

  async closeLoginModal() {
    if (await this.closeModalButton.isVisible()) {
      await this.closeModalButton.click();
    }
  }

  async navigateAndClickElectronicsLink() {
    await this.electronicsCategoryLinkLocator.click();
  }

  getElectronicsHeading() {
    return this.electronicsHeadingLocator;
  }

  isElectronicsCategoryLinkVisible() {
    return this.electronicsCategoryLinkLocator.isVisible();
  }
}
