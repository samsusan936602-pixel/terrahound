import { expect, test } from 'vitest';
import { siteConfig } from './site';

test('uses the configured public company contact details and domain', () => {
  expect(siteConfig).toMatchObject({
    url: 'https://vinylvaultle.com',
    email: 'support@vinylvaultle.com',
    phone: '(207) 516-3537',
    company: 'Nel Gunnar LLC',
    address: '372 24th St, Suite 213, Ogden, UT 84401',
  });
});
