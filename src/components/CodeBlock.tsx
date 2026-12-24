import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  title?: string;
}

const KEYWORDS = new Set([
  'function',
  'procedure',
  'comment',
  'dictionary',
  'algorithm',
  'input',
  'array',
  'of',
  'integer',
  'real',
  'if',
  'then',
  'else',
  'return',
  'output',
  'div',
  'floor',
  'for',
  'while',
  'do',
  'to',
  'end',
]);

function highlightLine(line: string): React.ReactNode {
  const trimmed = line.trimStart();
  if (trimmed.startsWith('comment')) {
    const indent = line.slice(0, line.length - trimmed.length);
    return (
      <>
        <span>{indent}</span>
        <span className="font-semibold text-[#D4A373]">comment</span>
        <span className="italic text-[#A8A29E]">{trimmed.slice(7)}</span>
      </>
    );
  }

  // Split preserving strings, words, and punctuation
  const tokens = line.split(/("[^"]*"|\b[a-zA-Z_][a-zA-Z0-9_]*\b)/g);
  return tokens.map((tok, i) => {
    if (!tok) return null;
    if (tok.startsWith('"') && tok.endsWith('"')) {
      return (
        <span key={i} className="text-[#C8D5B9]">
          {tok}
        </span>
      );
    }
    if (KEYWORDS.has(tok)) {
      return (
        <span key={i} className="font-semibold text-[#E6B88A]">
          {tok}
        </span>
      );
    }
    return <span key={i}>{tok}</span>;
  });
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ code, title = 'Pseudocode' }) => {
  const [copied, setCopied] = useState(false);
  const lines = code.trimEnd().split('\n');

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[#36312C] bg-[#1C1917] shadow-sm">
      <div className="flex items-center justify-between border-b border-[#322D28] bg-[#262320] px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#A67B5B]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#8B5E3C]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#6F4E37]/90" />
          <span className="ml-1.5 font-mono text-[11px] uppercase tracking-wider text-[#C7B9A7]">
            {title}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[11px] text-[#C7B9A7] transition hover:bg-[#36312C] hover:text-[#FAF8F3]"
          title="Salin pseudocode"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-[#8AB896]" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Disalin' : 'Salin'}
        </button>
      </div>
      <div className="overflow-x-auto p-4">
        <pre className="font-mono text-[13px] leading-relaxed text-[#F5EFE6]">
          {lines.map((line, index) => (
            <div key={index} className="flex">
              <span className="mr-4 inline-block w-5 shrink-0 select-none text-right text-[#6B6259]">
                {index + 1}
              </span>
              <span className="whitespace-pre">{highlightLine(line)}</span>
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
};
