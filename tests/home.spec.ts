import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { homeData } from '../test-data/home.data';

test.describe('Home', () => {
	let homePage: HomePage;
	test.beforeEach(async ({ page }) => {
		// go to the website
		homePage = new HomePage(page);
		await homePage.navigate();
	});

	test('Open HomePage and verify title', async ({ page }) => {
		// verify title
		await expect(page).toHaveTitle(homeData.homePageTitle);
	});
	test('Click get started button with CSS selector', async ({ page }) => {
		// click the button
		await homePage.getStarted.click();

		// verify url has #get-started
		await expect(page).toHaveURL(/.*#get-started/);
	});
	test('Verify heading text is visible using test selector', async ({ page }) => {
		// verify heading text is visilbe
		await expect(homePage.headingText).toBeVisible();
	});
	test('Verify home link is enabled using text and css selector', async ({ page }) => {
		// verify home text is visible
		await expect(homePage.homeText).toBeEnabled();
	});
	test('Verify text of all nav links', async ({ page }) => {
		// verify nav links text
		expect(await homePage.navLinks.allTextContents()).toEqual(homeData.expectedLinks);
	});
});
