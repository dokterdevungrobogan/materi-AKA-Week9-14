import React, { useMemo } from 'react';
import katex from 'katex';

interface MathProps {
  expr: string;
  display?: boolean;
  className?: string;
}

export const MathBlock: React.FC<MathProps> = ({
  expr,
  display = false,
  className = '',
}) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(expr, {
        displayMode: display,
        throwOnError: false,
        strict: false,
        trust: false,
      });
    } catch {
      return expr;
    }
  }, [expr, display]);

  if (display) {
    return (
      <div
        className={`overflow-x-auto py-1 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

interface RichMathTextProps {
  text: string;
  className?: string;
}

/**
 * Renders Indonesian/English prose containing inline `$ ... $`, display `$$ ... $$`,
 * and inline code `` ` ... ` `` seamlessly with KaTeX.
 */
export const RichMathText: React.FC<RichMathTextProps> = ({ text, className = '' }) => {
  const segments = useMemo(() => {
    const tokenRegex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|`[^`]+?`)/g;
    const parts: { type: 'text' | 'inline-math' | 'block-math' | 'code'; value: string }[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = tokenRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push({ type: 'text', value: text.slice(lastIndex, match.index) });
      }
      const token = match[0];
      if (token.startsWith('$$') && token.endsWith('$$')) {
        parts.push({ type: 'block-math', value: token.slice(2, -2).trim() });
      } else if (token.startsWith('$') && token.endsWith('$')) {
        parts.push({ type: 'inline-math', value: token.slice(1, -1).trim() });
      } else if (token.startsWith('`') && token.endsWith('`')) {
        parts.push({ type: 'code', value: token.slice(1, -1) });
      }
      lastIndex = match.index + token.length;
    }

    if (lastIndex < text.length) {
      parts.push({ type: 'text', value: text.slice(lastIndex) });
    }
    return parts;
  }, [text]);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === 'block-math') {
          return <MathBlock key={idx} expr={seg.value} display />;
        }
        if (seg.type === 'inline-math') {
          return <MathBlock key={idx} expr={seg.value} />;
        }
        if (seg.type === 'code') {
          return (
            <code
              key={idx}
              className="mx-0.5 rounded-md border border-[#E5DACB] bg-[#F2ECE1] px-1.5 py-0.5 font-mono text-[0.86em] font-medium text-[#6F4E37]"
            >
              {seg.value}
            </code>
          );
        }
        return <React.Fragment key={idx}>{seg.value}</React.Fragment>;
      })}
    </span>
  );
};
