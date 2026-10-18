type ShortcutModifierState = {
  altKey?: boolean;
  ctrlKey?: boolean;
  metaKey?: boolean;
  shiftKey?: boolean;
};

export const hasCommandModifier = (event: ShortcutModifierState): boolean =>
  Boolean(event.altKey || event.ctrlKey || event.metaKey);

export const hasShortcutModifier = (event: ShortcutModifierState): boolean =>
  hasCommandModifier(event) || Boolean(event.shiftKey);

const editableSelector = '[contenteditable="true"], [contenteditable=""]';

export const isEditable = (target: EventTarget | null): boolean =>
  target instanceof Element &&
  (target.matches(`input, textarea, select, ${editableSelector}`) ||
    Boolean(target.closest(editableSelector)));
