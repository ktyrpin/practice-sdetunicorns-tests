import { faker } from '@faker-js/faker';

export const contactData = {
	name: faker.person.fullName(),
	email: faker.internet.email(),
	phone: faker.phone.number(),
	message: faker.lorem.paragraphs(2),
	successAlert: 'Thanks for contacting us! We will be in touch with you shortly',
};
