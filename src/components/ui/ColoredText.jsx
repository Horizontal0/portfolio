import { TEXT_COLORS, resolveColor } from './colors.js';

/**
 * Inline helper to color a specific word or phrase inside any text or sticky note.
 */
export function ColoredText({ color = 'ink', children }) {
  return (
    <span style={{ color: resolveColor(color, TEXT_COLORS) }}>
      {children}
    </span>
  );
}

export default ColoredText;
