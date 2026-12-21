import type { Locator, Page } from '@playwright/test';

export class CatalogPageObject {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly nextButton: Locator;
  readonly previousButton: Locator;
  readonly detailsLinks: Locator;
  readonly detailsPanel: Locator;
  readonly closeDetailsButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByRole('searchbox', {
      name: 'Search characters',
    });
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.nextButton = page.getByRole('button', { name: 'Next' });
    this.previousButton = page.getByRole('button', { name: 'Previous' });
    this.detailsLinks = page.getByRole('link', { name: 'View details' });
    this.detailsPanel = page.getByRole('complementary', {
      name: 'Character details',
    });
    this.closeDetailsButton = page.getByRole('button', {
      name: 'Close character details',
    });
  }

  async open(pageNumber = 1) {
    await this.page.goto(`/characters?page=${pageNumber}`);
  }

  async search(characterName: string) {
    await this.searchInput.fill(characterName);
    await this.searchButton.click();
  }

  async openFirstCharacter() {
    await this.detailsLinks.first().click();
  }

  async closeDetails() {
    await this.closeDetailsButton.click();
  }
}
