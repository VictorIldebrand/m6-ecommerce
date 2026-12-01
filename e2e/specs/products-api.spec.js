import { expect, test } from '@playwright/test';

test('API lista produtos com preço textual e ordem crescente', async ({
  request,
}) => {
  const response = await request.get('/api/products');
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.products.length).toBeGreaterThan(0);
  expect(body.products.map(({ id }) => id)).toEqual(
    [...body.products.map(({ id }) => id)].sort((a, b) => a - b),
  );
  expect(body.products[0].price).toMatch(/^\d+\.\d{2}$/);
});
