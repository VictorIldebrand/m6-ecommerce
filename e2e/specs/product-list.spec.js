import { expect, test } from '@playwright/test';

test('apresenta produtos via Nginx, API e PostgreSQL', async ({ page }) => {
  await page.goto('/');
  const cards = page.locator('.product-card');
  await expect(cards.first()).toBeVisible();
  await expect(cards.first().locator('.product-price')).toContainText(/^R\$/);
});

test('apresenta estados vazio e erro usando respostas controladas', async ({
  page,
}) => {
  await page.route('**/api/products', async (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ products: [] }),
    }),
  );
  await page.goto('/');
  await expect(
    page.getByText('Nenhum produto disponível no momento.'),
  ).toBeVisible();

  await page.route('**/api/products', async (route) =>
    route.fulfill({
      status: 503,
      contentType: 'application/json',
      body: JSON.stringify({
        error: { code: 'UNAVAILABLE', message: 'Indisponível' },
      }),
    }),
  );
  await page.reload();
  await expect(
    page.getByText(
      'Não foi possível carregar os produtos. Tente novamente mais tarde.',
    ),
  ).toBeVisible();
});

test('mantém estado de carregamento enquanto a API está pendente', async ({
  page,
}) => {
  await page.route('**/api/products', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ products: [] }),
    });
  });
  await page.goto('/');
  await expect(page.getByText('Carregando produtos…')).toBeVisible();
});
