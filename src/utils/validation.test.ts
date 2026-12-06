import test from 'node:test';
import assert from 'node:assert/strict';
import { hasValidationErrors, validateContactForm } from './validation';

test('rejects empty contact form fields', () => {
  const errors = validateContactForm({ name: '', email: '   ', message: '' });
  assert.equal(hasValidationErrors(errors), true);
  assert.equal(errors.name, 'Please enter your name.');
  assert.equal(errors.email, 'Please enter your email address.');
  assert.equal(errors.message, 'Please enter a short message.');
});

test('rejects malformed email addresses while accepting valid name and message', () => {
  const errors = validateContactForm({
    name: 'Alex Rivera',
    email: 'invalid-email',
    message: 'Looking forward to collaborating.',
  });
  assert.equal(hasValidationErrors(errors), true);
  assert.equal(errors.name, undefined);
  assert.equal(errors.email, 'Please enter a valid email address.');
  assert.equal(errors.message, undefined);
});

test('accepts valid trimmed input without errors', () => {
  const errors = validateContactForm({
    name: '  Alex Rivera ',
    email: ' alex@example.com ',
    message: ' Hello there. ',
  });
  assert.equal(hasValidationErrors(errors), false);
  assert.deepEqual(errors, {});
});
