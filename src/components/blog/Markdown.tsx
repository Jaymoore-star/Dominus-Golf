import { Fragment, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { href } from '../../lib/routerLinks';

/**
 * Renders the small Markdown subset the blog editor documents. Everything is
 * built as React elements, never injected HTML, so a post cannot carry script.
 *
 *   ## Heading   ### Smaller heading
 *   - bullet     1. numbered
 *   > quote
 *   ![alt text](https://image-url)      (on its own line)
 *   **bold**  *italic*  [link](/internal-page or https://...)
 *
 * Blank lines separate paragraphs.
 */

const text = 'font-sans text-base text-muted-foreground leading-relaxed';

function safeUrl(url: string): string | null {
  const trimmed = url.trim();
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^mailto:/i.test(trimmed)) return trimmed;
  return null;
}

function inline(source: string): ReactNode[] {
  const out: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let last = 0;
  let key = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(source))) {
    if (match.index > last) out.push(source.slice(last, match.index));
    if (match[1] !== undefined) {
      const url = safeUrl(match[2]);
      if (!url) {
        out.push(match[1]);
      } else if (url.startsWith('/')) {
        // Internal links use the router, never a plain <a> (CLAUDE.md).
        out.push(
          <Link key={key++} to={href(url)} className="text-accent hover:underline">
            {match[1]}
          </Link>,
        );
      } else {
        out.push(
          <a key={key++} href={url} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
            {match[1]}
          </a>,
        );
      }
    } else if (match[3] !== undefined) {
      out.push(
        <strong key={key++} className="font-semibold text-foreground">
          {match[3]}
        </strong>,
      );
    } else {
      out.push(<em key={key++}>{match[4]}</em>);
    }
    last = pattern.lastIndex;
  }
  if (last < source.length) out.push(source.slice(last));
  return out;
}

type Block =
  | { kind: 'h2' | 'h3' | 'p' | 'quote'; text: string }
  | { kind: 'ul' | 'ol'; items: string[] }
  | { kind: 'img'; alt: string; src: string };

function parse(markdown: string): Block[] {
  const blocks: Block[] = [];
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
  let para: string[] = [];
  let list: { kind: 'ul' | 'ol'; items: string[] } | null = null;
  let quote: string[] = [];

  const flush = () => {
    if (para.length) blocks.push({ kind: 'p', text: para.join(' ') });
    if (list) blocks.push(list);
    if (quote.length) blocks.push({ kind: 'quote', text: quote.join(' ') });
    para = [];
    list = null;
    quote = [];
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      flush();
      continue;
    }
    let m: RegExpMatchArray | null;
    if ((m = line.match(/^(#{2,3})\s+(.+)$/))) {
      flush();
      blocks.push({ kind: m[1].length === 2 ? 'h2' : 'h3', text: m[2] });
    } else if (line.startsWith('# ')) {
      // The post title is the page's only <h1>, so "# " becomes a section heading.
      flush();
      blocks.push({ kind: 'h2', text: line.slice(2) });
    } else if ((m = line.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/))) {
      flush();
      const src = safeUrl(m[2]);
      if (src) blocks.push({ kind: 'img', alt: m[1], src });
    } else if ((m = line.match(/^[-*]\s+(.+)$/))) {
      if (para.length || quote.length || list?.kind === 'ol') flush();
      list = list ?? { kind: 'ul', items: [] };
      list.items.push(m[1]);
    } else if ((m = line.match(/^\d+[.)]\s+(.+)$/))) {
      if (para.length || quote.length || list?.kind === 'ul') flush();
      list = list ?? { kind: 'ol', items: [] };
      list.items.push(m[1]);
    } else if ((m = line.match(/^>\s?(.*)$/))) {
      if (para.length || list) flush();
      quote.push(m[1]);
    } else {
      if (list || quote.length) flush();
      para.push(line);
    }
  }
  flush();
  return blocks;
}

export function Markdown({ source }: { source: string }) {
  return (
    <>
      {parse(source).map((block, i) => {
        switch (block.kind) {
          case 'h2':
            return (
              <h2 key={i} className="font-serif text-2xl sm:text-3xl font-bold text-foreground mt-12 mb-5">
                {inline(block.text)}
              </h2>
            );
          case 'h3':
            return (
              <h3 key={i} className="font-serif text-xl font-bold text-foreground mt-8 mb-3">
                {inline(block.text)}
              </h3>
            );
          case 'p':
            return (
              <p key={i} className={`${text} mb-5`}>
                {inline(block.text)}
              </p>
            );
          case 'quote':
            return (
              <blockquote key={i} className="font-serif text-xl text-foreground italic border-l-2 border-accent pl-6 my-8">
                {inline(block.text)}
              </blockquote>
            );
          case 'ul':
          case 'ol': {
            const Tag = block.kind;
            return (
              <Tag
                key={i}
                className={`${text} ${block.kind === 'ul' ? 'list-disc' : 'list-decimal'} pl-6 space-y-2 mb-6`}
              >
                {block.items.map((item, j) => (
                  <li key={j}>{inline(item)}</li>
                ))}
              </Tag>
            );
          }
          case 'img':
            return (
              <figure key={i} className="my-8">
                <img src={block.src} alt={block.alt} loading="lazy" className="w-full h-auto border border-border" />
                {block.alt && (
                  <figcaption className="font-sans text-sm text-muted-foreground mt-2">{block.alt}</figcaption>
                )}
              </figure>
            );
          default:
            return <Fragment key={i} />;
        }
      })}
    </>
  );
}
