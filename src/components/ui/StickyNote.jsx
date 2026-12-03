import { NOTE_COLORS, TEXT_COLORS, resolveColor } from './colors.js';

/**
 * Reusable sticky note card with configurable note background and text color.
 */
export function StickyNote({
  title,
  children,
  noteColor = 'yellow',
  textColor = 'ink',
  rotate = -1.5,
  className = '',
}) {
  const style = {
    '--note-bg': resolveColor(noteColor, NOTE_COLORS),
    '--note-text': resolveColor(textColor, TEXT_COLORS),
		backgroundColor: resolveColor(noteColor, NOTE_COLORS) ?? NOTE_COLORS.yellow,
    transform: `rotate(${rotate}deg)`,
  };

  return (
    <aside className={`sticky-note ${className}`.trim()} style={style}>
      {title && <h3 className="sticky-note-title">{title}</h3>}
      <div className="sticky-note-body">{children}</div>
    </aside>
  );
}

export default StickyNote;
