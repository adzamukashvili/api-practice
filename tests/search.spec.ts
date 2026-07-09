import { test, expect, request } from '@playwright/test';
import { SearchAPI } from '../src/api/search.api';

test.describe('Search Product API', () => {
  let searchAPI: SearchAPI;

  test.beforeEach(async ({ request }) => {
    searchAPI = new SearchAPI(request, 'https://automationexercise.com/api');
  });

  test('API 5: POST To Search Product', async () => {
    const { status, body } = await searchAPI.searchProduct('top');
    expect(status).toBe(200);
    expect(body.responseCode).toBe(200);
    expect(body.products).toBeDefined();
  });

  test('API 6: POST To Search Product without parameter', async () => {
    const { status, body } = await searchAPI.searchProductWithoutParam();
    expect(status).toBe(200);
    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('missing');
  });
});