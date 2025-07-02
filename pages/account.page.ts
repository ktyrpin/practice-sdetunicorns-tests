import { Locator, Page } from '@playwright/test';

export class AccountPage {
	private page: Page;
	recentPostsList: Locator;
	accessOrders: Locator;
	accessDownloads: Locator;
	accountLogin: Locator;
	accountRegister: Locator;

	constructor(page: Page) {
		this.page = page;
		this.accessOrders = page.locator(`li a[href*='orders']`);
		this.accessDownloads = page.locator(`li a[href*='downloads']`);
		this.accountLogin = page.locator('form[class*="login"]');
		this.accountRegister = page.locator('form[class*="register"]');
	}
	async navigate() {
		await this.page.goto('/my-account');
	}
}
