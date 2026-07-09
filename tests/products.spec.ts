import { test, expect, request } from '@playwright/test';
import { ProductsAPI } from '../src/api/products.api';

test.describe('Products & Brands API', () => {
  let productsAPI: ProductsAPI;

  test.beforeEach(async ({ request }) => {
    productsAPI = new ProductsAPI(request, 'https://automationexercise.com/api');
  });

  test('API 1: Get All Products List', async () => {
    const { status, body } = await productsAPI.getAllProducts();
    expect(status).toBe(200);
    expect(body.responseCode).toBe(200);
  });

  test('API 2: POST To All Products List (Should Fail)', async () => {
    const { status, body } = await productsAPI.postAllProducts();
    expect(status).toBe(200);
    expect(body.responseCode).toBe(405);
  });

  test('API 3: Get All Brands List', async () => {
    const { status, body } = await productsAPI.getAllBrands();
    expect(status).toBe(200);
    expect(body.responseCode).toBe(200);
  });

  test('API 4: PUT To All Brands List (Should Fail)', async () => {
    const { status, body } = await productsAPI.putAllBrands();
    expect(status).toBe(200);
    expect(body.responseCode).toBe(405);
  });
});