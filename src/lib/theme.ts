export type ThemeMode = 'light' | 'dark' | 'system';

type ThemeRoot = Pick<HTMLElement, 'removeAttribute' | 'setAttribute'>;
type ThemeButton = Pick<HTMLButtonElement, 'dataset' | 'setAttribute'>;

export function readTheme(read: () => string | null): ThemeMode {
  try {
    const value = read();
    return value === 'light' || value === 'dark' || value === 'system' ? value : 'system';
  } catch {
    return 'system';
  }
}

/** System has no data attribute so CSS media queries remain in control. */
export function applyTheme(mode: ThemeMode, root: ThemeRoot, buttons: Iterable<ThemeButton>) {
  if (mode === 'system') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', mode);
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.themeChoice === mode));
}
