import { useState } from 'react';

const TOKEN_REGEX =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|#[^\n]*)|(`(?:\\.|[^`])*`|"(?:\\.|[^"])*"|'(?:\\.|[^'])*')|\b(function|const|let|var|return|import|export|default|from|if|else|for|while|switch|case|break|new|class|extends|async|await|try|catch|throw|def|in|as|and|or|not|is|pass|self|None|True|False|func|void|do|done|echo|true|false|null|undefined)\b|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_$][\w$]*)(?=\s*\()|([{}()[\].,;:=+\-*/<>!?&|]+)/g;

function tokenizeLine(line) {
  const tokens = [];
  let lastIndex = 0;
  TOKEN_REGEX.lastIndex = 0;

  let match;
  while ((match = TOKEN_REGEX.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'plain', value: line.slice(lastIndex, match.index) });
    }

    const [, comment, string, keyword, number, fnName, punct] = match;
    let type = 'plain';
    if (comment) type = 'comment';
    else if (string) type = 'string';
    else if (keyword) type = 'keyword';
    else if (number) type = 'number';
    else if (fnName) type = 'function';
    else if (punct) type = 'punct';

    tokens.push({ type, value: match[0] });
    lastIndex = TOKEN_REGEX.lastIndex;
  }

  if (lastIndex < line.length) {
    tokens.push({ type: 'plain', value: line.slice(lastIndex) });
  }

  return tokens;
}

/**
 * Pretty-printed code block with pen-ink syntax highlighting, optional line numbers, and copy button.
 */
export function CodeBlock({
  code,
  language = 'js',
  showLineNumbers = true,
  className = '',
  animate = false,
}) {
  const [copied, setCopied] = useState(false);
  const lines = code.replace(/\n$/, '').split('\n');

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  }

  return (
    <div className={`code-block ${className} ${animate ? 'is-animating' : ''}`.trim()}>
      <svg
        className="code-block-sketch"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M 1.8,2.2 L 98.8,3.2 L 96.2,97.5 L 1.2,98.3 L 2.2,2.8"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 2.0,1.4 Q 25,2.4 52,2.6 M 98.2,4.2 L 96.4,52 M 58,96.8 L 95.8,97.4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="code-block-header">
        <span className="code-block-lang">{language}</span>
        <button type="button" className="code-block-copy" onClick={handleCopy}>
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className="code-preview code-typewriter">
        <code>
          {lines.map((line, i) => (
            <span
              key={i}
              className="code-line"
              style={animate ? { '--line-index': i } : undefined}
            >
              {showLineNumbers && (
                <span className="code-line-num">{i + 1}</span>
              )}
              <span className="code-line-content">
                {tokenizeLine(line).map((tok, j) => (
                  <span key={j} className={`tok-${tok.type}`}>
                    {tok.value}
                  </span>
                ))}
              </span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

export default CodeBlock;
