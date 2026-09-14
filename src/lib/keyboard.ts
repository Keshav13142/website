type ShortcutModifierState = {
  altKey?: boolean;
  ctrlKey?: boolean;
  metaKey?: boolean;
  shiftKey?: boolean;
};

export const hasShortcutModifier = (event: ShortcutModifierState): boolean =>
  Boolean(event.altKey || event.ctrlKey || event.metaKey || event.shiftKey);
