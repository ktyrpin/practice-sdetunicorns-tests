import { Page, Locator } from '@playwright/test';

export class HomePage {
	private page: Page;
	getStarted: Locator;
	headingText: Locator;
  homeText: Locator;
  navLinks: Locator;
	constructor(page: Page) {
		this.page = page;
		this.getStarted = page.locator('#get-started');
		this.headingText = page.locator('text=Think different. Make different.');
    this.homeText = page.locator('#zak-primary-menu:has-text("Home")');
    this.navLinks = page.locator('#zak-primary-menu li[id*=menu]');
	}

	async navigate() {
		await this.page.goto('/');
	}
}
