import { HIGHLIGHT_COLORS, resolveColor } from './colors.js';

/**
 * Inline marker-style text highlighter for notes, paragraphs, and headings.
 */
export function Highlight({ color = 'yellow', children }) {
  return (
    <mark
      className="highlighter"
      style={{ '--hl-color': resolveColor(color, HIGHLIGHT_COLORS) }}
    >
      {children}
    </mark>
  );
}

export default Highlight;
