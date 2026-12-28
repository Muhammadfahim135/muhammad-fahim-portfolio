import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mailtoLink, readEmailJsConfig, validateContact } from './contact.ts';

const valid = {
  name: 'Test Recruiter',
  email: 'recruiter@example.com',
  subject: 'Frontend role',
  message: 'We would like to talk & meet next week.',
};

test('a complete message has no errors', () => {
  assert.deepEqual(validateContact(valid), {});
});

test('every empty field is reported', () => {
  const errors = validateContact({ name: '', email: '', subject: '', message: '' });
  assert.deepEqual(Object.keys(errors).sort(), ['email', 'message', 'name', 'subject']);
});

test('malformed email addresses are rejected', () => {
  for (const email of ['plain', 'a@b', 'a b@c.com', '@c.com']) {
    assert.ok(validateContact({ ...valid, email }).email, email);
  }
});

test('the email link keeps special characters intact', () => {
  const url = new URL(mailtoLink(valid));
  assert.equal(url.searchParams.get('subject'), valid.subject);
  assert.ok(url.searchParams.get('body')?.startsWith(valid.message));
});

test('EmailJS is used only when all three keys are present', () => {
  assert.equal(readEmailJsConfig({ VITE_EMAILJS_SERVICE_ID: 'a', VITE_EMAILJS_TEMPLATE_ID: 'b' }), null);
  assert.deepEqual(
    readEmailJsConfig({
      VITE_EMAILJS_SERVICE_ID: 'a',
      VITE_EMAILJS_TEMPLATE_ID: 'b',
      VITE_EMAILJS_PUBLIC_KEY: 'c',
    }),
    { serviceId: 'a', templateId: 'b', publicKey: 'c' },
  );
});
