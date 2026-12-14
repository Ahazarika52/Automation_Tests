import { test, expect } from '@playwright/test';
import LoginPage from '../pages/login';

test('homepage loads', async ({ page }) => {


 const useremail = "ahazarika52@gmail.com";
 const password = "Anshuman@123";
 const login = new LoginPage(page);
 await login.goto();
 await login.validateLoginPage(useremail, password);
  await page.screenshot({ path: 'homepage.png' });
});

test('API: GET /api/productsList returns products', async ({ request }) => {
  const res = await request.get('/api/productsList');
  expect(res.ok()).toBeTruthy();
  const body = await res.json();
  expect(body.responseCode).toBe(200);
  expect(body.products.length).toBeGreaterThan(0);
  console.log(`Got ${body.products.length} products, first: ${body.products[0].name}`);
});
