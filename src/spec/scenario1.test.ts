import { test, expect } from '../fixtures/test.fixture';
import { credentials } from '../data/credentials.data';

test('Scenario 1 - add 1 product and verify cart counter', async ({ pageObjects }) => {
  // 1. Navigate to the login page
  await pageObjects.login.goto();

  // 2. Sign in as standard_user
  await pageObjects.login.logIn(credentials.standart_user);

  // Verify home page is visible
  await pageObjects.inventory.isHomeVisible();

  // 3. Add one product to the cart
  const names = await pageObjects.inventory.getAllProductNames();
  const firstProduct = names[0];
  await pageObjects.inventory.addProductByName(firstProduct);

  // Verify the cart counter shows 1
  const count = await pageObjects.inventory.getCartCount();
  expect(count).toBe(1);
});
