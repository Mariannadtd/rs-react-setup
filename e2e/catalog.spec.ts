import { expect, test } from '@playwright/test';
import { CatalogPageObject } from './pages/CatalogPage';
import { mockCharactersApi } from './mockCharactersApi';

test.beforeEach(async ({ page }) => {
  await mockCharactersApi(page);
});

test('changes the catalog page', async ({ page }) => {
  const catalog = new CatalogPageObject(page);

  await catalog.open();

  await expect(page.getByText(/^Page 1 of \d+$/u)).toBeVisible();
  await catalog.nextButton.click();

  await expect(page).toHaveURL(/page=2/u);
  await expect(page.getByText(/^Page 2 of \d+$/u)).toBeVisible();
});

test('searches for a character', async ({ page }) => {
  const catalog = new CatalogPageObject(page);

  await catalog.open(2);
  await catalog.search('Morty');

  await expect(page).toHaveURL(/page=1&search=Morty/u);
  await expect(page.getByRole('heading', { name: /Morty/iu }).first()).toBeVisible();
});

test('opens and closes character details', async ({ page }) => {
  const catalog = new CatalogPageObject(page);

  await catalog.open();
  await catalog.openFirstCharacter();

  await expect(catalog.detailsPanel).toBeVisible();
  await expect(page).toHaveURL(/\/characters\/\d+\?page=1/u);

  await catalog.closeDetails();

  await expect(catalog.detailsPanel).toBeHidden();
  await expect(page).toHaveURL(/\/characters\?page=1$/u);
});

test('shows the 404 page', async ({ page }) => {
  await page.goto('/unknown-route');

  await expect(page.getByRole('heading', { name: /404.*page not found/iu })).toBeVisible();

  await expect(page.getByRole('link', { name: 'Return to the character catalog' })).toBeVisible();
});
