import React from 'react';

/**
 * Turns the light markup used in content.ts into React nodes.
 *   ==highlight==  **bold**  *italic*  [[to-do]]  {{small tag}}   and \n for a line break.
 */
const TOKEN = /(==[^=]+==|\*\*[^*]+\*\*|\*[^*]+\*|\[\[[^\]]+\]\]|\{\{[^}]+\}\}|\n)/g;

export function fmt(text: string): React.ReactNode {
  const parts = text.split(TOKEN).filter((p) => p !== '');
  return parts.map((p, i) => {
    if (p === '\n') return <br key={i} />;
    if (p.startsWith('==')) return <mark key={i} className="hl">{p.slice(2, -2)}</mark>;
    if (p.startsWith('**')) return <strong key={i}>{p.slice(2, -2)}</strong>;
    if (p.startsWith('[[')) return <span key={i} className="todo">[{p.slice(2, -2)}]</span>;
    if (p.startsWith('{{')) return <span key={i} className="mono tiny"> {p.slice(2, -2)}</span>;
    if (p.startsWith('*')) return <em key={i}>{p.slice(1, -1)}</em>;
    return <React.Fragment key={i}>{p}</React.Fragment>;
  });
}
