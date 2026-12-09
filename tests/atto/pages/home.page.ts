import { Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class HomePage extends BasePage {
  protected readonly path = "/";

  constructor(protected readonly page: Page) {
    super(page);
  }

  get fashionCategory() {
    return this.page.getByRole('link', { name: 'Fashion' }).nth(0);
  }

  get mobilesCategory() {
    return this.page.getByRole('link', { name: 'Mobiles' });
  }

  get electronicsCategory() {
    return this.page.getByRole('link', { name: 'Electronics' });
  }

  get beautyCategory() {
    return this.page.getByRole('link', { name: 'Beauty' });
  }

  get homeCategory() {
    return this.page.getByRole('link', { name: 'Home' });
  }

  get appliancesCategory() {
    return this.page.getByRole('link', { name: 'Appliances' });
  }

  get toysBabyCategory() {
    return this.page.getByRole('link', { name: 'Toys, baby..' });
  }

  get foodHealthCategory() {
    return this.page.getByRole('link', { name: 'Food & Health' });
  }

  get autoAccessoriesCategory() {
    return this.page.getByRole('link', { name: 'Auto Accessories' });
  }

  get sportsFitnessCategory() {
    return this.page.getByRole('link', { name: 'Sports & Fitness' });
  }

  get furnitureCategory() {
    return this.page.getByRole('link', { name: 'Furniture' });
  }

  get booksCategory() {
    return this.page.getByRole('link', { name: 'Books' });
  }

  get twoWheelersCategory() {
    return this.page.getByRole('link', { name: '2 Wheelers' });
  }
}