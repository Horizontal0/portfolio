export const NOTE_COLORS = {
  yellow: 'var(--sticky-yellow)',
  pink: 'var(--sticky-pink)',
  blue: 'var(--sticky-blue)',
  green: 'var(--sticky-green)',
};

export const TEXT_COLORS = {
  ink: 'var(--ink-default)',
  red: 'var(--ink-red)',
  blue: 'var(--ink-blue)',
  green: 'var(--ink-green)',
  purple: 'var(--ink-purple)',
};

export const HIGHLIGHT_COLORS = {
  yellow: 'var(--hl-yellow)',
  pink: 'var(--hl-pink)',
  blue: 'var(--hl-blue)',
  green: 'var(--hl-green)',
  orange: 'var(--hl-orange)',
  'stabilo-yellow': 'var(--hl-stabilo-yellow)',
  'stabilo-pink': 'var(--hl-stabilo-pink)',
  'stabilo-green': 'var(--hl-stabilo-green)',
  'stabilo-orange': 'var(--hl-stabilo-orange)',
  'stabilo-blue': 'var(--hl-stabilo-blue)',
  'stabilo-lavender': 'var(--hl-stabilo-lavender)',
  'stabilo-turquoise': 'var(--hl-stabilo-turquoise)',
  'stabilo-red': 'var(--hl-stabilo-red)',
};

export function resolveColor(value, presets) {
  if (!value) return undefined;
  return presets[value] ?? value;
}
