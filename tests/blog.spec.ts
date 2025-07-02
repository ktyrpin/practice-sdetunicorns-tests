import { test, expect } from '@playwright/test';
import { BlogPage } from '../pages/blog.page.ts';

test.describe('Blog', () => {
	let blogPage: BlogPage;
	test.beforeEach(async ({ page }) => {
		// go to the website
		blogPage = new BlogPage(page);
		await blogPage.navigate();
	});
	test('Verify Recent Posts count and verify the length of each list item', async ({ page }) => {
		// loop through the list and assert the char length > 10
		for (const el of await blogPage.recentPostsList.elementHandles()) {
			expect((await el.textContent())?.trim()?.length).toBeGreaterThan(10);
		}
		// assert the total length = 5
		expect(await blogPage.recentPostsList.count()).toEqual(5);
	});
});
