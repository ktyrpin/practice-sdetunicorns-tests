import { test, expect } from '@playwright/test';
import { ContactPage } from '../pages/contact.page';
import { contactData } from '../test-data/contact.data';

test.describe('Contact', () => {
	let contactPage: ContactPage;
	test.beforeEach(async ({ page }) => {
		// go to the website
		contactPage = new ContactPage(page);
		await contactPage.navigate();
	});
	test('Fill contact form and verify success message', async ({ page }) => {
		// fill out the input fields
		await contactPage.submitForm(contactData.name, contactData.email, contactData.phone, contactData.message);
		// verify success message
		await expect(contactPage.successAlert).toHaveText(contactData.successAlert);
	});
});
