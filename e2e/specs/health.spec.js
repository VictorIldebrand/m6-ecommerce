import { expect, test } from '@playwright/test';

test('health check confirma API e banco pelo Nginx', async ({ request }) => {
  const response = await request.get('/health');
  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual({ status: 'ok', database: 'ok' });
});
