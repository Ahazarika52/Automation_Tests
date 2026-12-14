import { Request } from "playwright";
import test, { expect } from '@playwright/test';

test('API: GET /api/productsList returns products', async ({ request }) => {
  const response = await request.get(
    'https://automationexercise.com/api/productsList')

    expect(response.status()).toBe(200);
    const body = await response.json();
    console.log(body)

});


