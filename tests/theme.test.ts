import { expect, test } from 'bun:test';
import { applyTheme, readTheme } from '../src/lib/theme';

class FakeRoot {
  attributes = new Map<string, string>();
  removeAttribute(name: string) { this.attributes.delete(name); }
  setAttribute(name: string, value: string) { this.attributes.set(name, value); }
}
class FakeButton {
  dataset: DOMStringMap;
  attributes = new Map<string, string>();
  constructor(choice: string) { this.dataset = { themeChoice: choice } as DOMStringMap; }
  setAttribute(name: string, value: string) { this.attributes.set(name, value); }
}

test('System removes the theme attribute so OS media queries select the palette', () => {
  const root = new FakeRoot();
  root.setAttribute('data-theme', 'dark');
  const buttons = ['light', 'dark', 'system'].map((choice) => new FakeButton(choice));
  applyTheme('system', root, buttons);
  expect(root.attributes.has('data-theme')).toBe(false);
  expect(buttons.map((button) => button.attributes.get('aria-pressed'))).toEqual(['false', 'false', 'true']);
});

test('explicit modes persist as attributes and storage failures fall back to System', () => {
  const root = new FakeRoot();
  applyTheme('dark', root, []);
  expect(root.attributes.get('data-theme')).toBe('dark');
  expect(readTheme(() => { throw new Error('blocked'); })).toBe('system');
  expect(readTheme(() => 'invalid')).toBe('system');
});
