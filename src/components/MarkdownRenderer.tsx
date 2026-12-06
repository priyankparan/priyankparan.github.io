import { type ReactNode, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { type MarkdownBlock, sanitizeHref } from '../utils/blog';
import { SafeImage } from './SafeImage';

interface MarkdownRendererProps {
  blocks: MarkdownBlock[];
}

function CodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="my-6">
      <div className="flex items-center justify-between rounded-t-lg border border-b-0 border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-1.5 font-mono text-xs text-[var(--text-muted)]">
        <span>{language}</span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? `Copied ${language} snippet` : `Copy ${language} snippet`}
          className="inline-flex min-h-7 items-center gap-1.5 rounded-md px-2 py-1 font-sans text-xs font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--status-success)]" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="!mt-0 !rounded-t-none">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function renderInlineText(text: string, keyPrefix: string): ReactNode[] {
  const tokenPattern =
    /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(tokenPattern);

  return parts.map((part, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={key}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={key}>{part.slice(1, -1)}</em>;
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return <code key={key}>{part.slice(1, -1)}</code>;
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const safeUrl = sanitizeHref(linkMatch[2]);
      if (!safeUrl) {
        return <span key={key}>{linkMatch[1]}</span>;
      }
      const isExternal =
        safeUrl.startsWith('http://') || safeUrl.startsWith('https://');
      return (
        <a
          key={key}
          href={safeUrl}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
        >
          {linkMatch[1]}
        </a>
      );
    }
    return <span key={key}>{part}</span>;
  });
}

export function MarkdownRenderer({ blocks }: MarkdownRendererProps) {
  return (
    <div className="editorial-prose">
      {blocks.map((block, index) => {
        const key = `md-block-${index}`;
        switch (block.type) {
          case 'heading': {
            if (block.level === 1) {
              return (
                <h1 key={key} id={block.id} className="scroll-mt-24">
                  {renderInlineText(block.text, key)}
                </h1>
              );
            }
            if (block.level === 2) {
              return (
                <h2 key={key} id={block.id} className="scroll-mt-24">
                  {renderInlineText(block.text, key)}
                </h2>
              );
            }
            return (
              <h3 key={key} id={block.id} className="scroll-mt-24">
                {renderInlineText(block.text, key)}
              </h3>
            );
          }
          case 'paragraph':
            return <p key={key}>{renderInlineText(block.text, key)}</p>;
          case 'code':
            return (
              <CodeBlock
                key={key}
                language={block.language}
                code={block.code}
              />
            );
          case 'list': {
            const ListTag = block.ordered ? 'ol' : 'ul';
            return (
              <ListTag key={key}>
                {block.items.map((item, itemIndex) => (
                  <li key={`${key}-item-${itemIndex}`}>
                    {renderInlineText(item, `${key}-item-${itemIndex}`)}
                  </li>
                ))}
              </ListTag>
            );
          }
          case 'blockquote':
            return (
              <blockquote key={key}>
                {block.lines.map((line, lineIndex) => (
                  <p key={`${key}-q-${lineIndex}`} className="!my-1">
                    {renderInlineText(line, `${key}-q-${lineIndex}`)}
                  </p>
                ))}
              </blockquote>
            );
          case 'table':
            return (
              <div key={key} className="overflow-x-auto">
                <table>
                  <thead>
                    <tr>
                      {block.headers.map((header, hIdx) => (
                        <th key={`${key}-th-${hIdx}`}>
                          {renderInlineText(header, `${key}-th-${hIdx}`)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rIdx) => (
                      <tr key={`${key}-tr-${rIdx}`}>
                        {row.map((cell, cIdx) => (
                          <td key={`${key}-td-${rIdx}-${cIdx}`}>
                            {renderInlineText(cell, `${key}-td-${rIdx}-${cIdx}`)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case 'image': {
            const safeSrc = sanitizeHref(block.src);
            return (
              <figure key={key} className="my-6">
                <SafeImage
                  src={safeSrc ?? undefined}
                  alt={block.alt || 'Article figure'}
                  className="aspect-[16/9] w-full"
                />
                {block.alt && (
                  <figcaption className="mt-2 text-xs text-[var(--text-muted)]">
                    {block.alt}
                  </figcaption>
                )}
              </figure>
            );
          }
          case 'hr':
            return (
              <hr
                key={key}
                className="my-8 border-0 border-t border-[var(--border-hairline)]"
              />
            );
        }
      })}
    </div>
  );
}
