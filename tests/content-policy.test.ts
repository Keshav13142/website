import { expect, test } from 'bun:test';
import { getContentMode, isDiscoverable, isRoutable } from '../src/lib/content-policy';
const entry = (visibility: 'public' | 'private' | 'unlisted', draft = false) => ({ data: { visibility, draft } });
test('public mode never routes drafts or private entries', () => {
  expect(isRoutable(entry('public', true), 'public')).toBe(false);
  expect(isRoutable(entry('private'), 'public')).toBe(false);
  expect(isRoutable(entry('unlisted'), 'public')).toBe(true);
});
test('only public entries are discoverable in a public artifact', () => {
  expect(isDiscoverable(entry('public'), 'public')).toBe(true);
  expect(isDiscoverable(entry('unlisted'), 'public')).toBe(false);
  expect(isDiscoverable(entry('private'), 'public')).toBe(false);
});
test('content mode rejects unsafe values', () => {
  expect(getContentMode()).toBe('public');
  expect(() => getContentMode('preview')).toThrow('Invalid CONTENT_MODE');
});
