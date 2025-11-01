import { test as baseTest, expect } from '@playwright/test';
import { PageObjectsManager } from '../pages/pageObjectsManager.po';

type TFixtures = {
  pageObjects: PageObjectsManager;
};

export const test = baseTest.extend<TFixtures>({
  pageObjects: async ({ page }, use) => {
    const manager = new PageObjectsManager(page);
    await use(manager);
  },
});

export { expect };
