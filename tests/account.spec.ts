import { test, expect } from '@playwright/test';
import { AccountPage } from '../pages/account.page';

test.describe('My Account', () => {
	let accountPage: AccountPage;
	test.beforeEach(async ({ page }) => {
		// go to the website
		accountPage = new AccountPage(page);
		await accountPage.navigate();
	});

	test('Access Orders', async ({ page }) => {
		await accountPage.accessOrders.click();
		await expect(page).toHaveURL(/.*orders/);
	});

	test('Access Downloads', async ({ page }) => {
		await accountPage.accessDownloads.click();
		await expect(page).toHaveURL(/.*downloads/);
	});
});

test.describe('Account Page', () => {
	let accountPage: AccountPage;
	test.use({ storageState: 'notLoggedInState.json' });

	test.beforeEach(async ({ page }) => {
		// go to the website
		accountPage = new AccountPage(page);
		await accountPage.navigate();
	});

	test('Verify login and register is visible', async ({ page }) => {
		await expect(accountPage.accountLogin).toBeVisible();
		await expect(accountPage.accountRegister).toBeVisible();
	});
});
