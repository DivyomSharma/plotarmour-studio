import { Fragment, type ReactNode } from "react";

/**
 * Renderer for the markdown subset the journal is authored in: `##` headings,
 * `>` quotes, `-` lists, paragraphs, and inline `**bold**`, `` `code` ``, and
 * `[text](href)`. A standalone `::cta[label](https://...)` renders a primary link.
 *
 * Deliberately not a full markdown parser and deliberately not `dangerouslySet
 * InnerHTML` — content is authored in-repo, and everything renders as React
 * elements so no authored string can ever become markup.
 */

const INLINE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

function inline(text: string, keyPrefix: string): ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    const key = `${keyPrefix}-${i}`;
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={key} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={key} className="rounded-sm bg-surface-2 px-1.5 py-0.5 font-mono text-[0.85em] text-ink">
          {part.slice(1, -1)}
        </code>
      );
    }
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      const [, label, href] = link;
      const external = /^https?:\/\//.test(href);
      return (
        <a
          key={key}
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="text-ink underline underline-offset-4 decoration-[var(--hairline-strong)] transition-colors duration-fast hover:decoration-ink"
        >
          {label}
        </a>
      );
    }
    return <Fragment key={key}>{part}</Fragment>;
  });
}

export function Markdown({ body }: { body: string }) {
  const blocks = body.trim().split(/\n{2,}/);

  return (
    <div className="max-w-[68ch]">
      {blocks.map((block, i) => {
        const key = `b-${i}`;
        const lines = block.split("\n");
        const cta = /^::cta\[([^\]\r\n]+)\]\((https:\/\/[^\s)]+)\)$/.exec(block);
        if (cta) {
          const [, label, href] = cta;
          return (
            <div key={key} className="mt-6">
              <a href={href} className="studio-button studio-button-primary">
                {label}
              </a>
            </div>
          );
        }

        if (block.startsWith("## ")) {
          return (
            <h2
              key={key}
              className="mt-12 font-display text-2xl font-semibold tracking-[-0.02em] text-ink first:mt-0"
            >
              {inline(block.slice(3), key)}
            </h2>
          );
        }

        if (block.startsWith("> ")) {
          return (
            <blockquote
              key={key}
              className="mt-7 border-l-2 border-[var(--hairline-strong)] pl-5 text-lg leading-relaxed text-ink"
            >
              {inline(lines.map((l) => l.replace(/^>\s?/, "")).join(" "), key)}
            </blockquote>
          );
        }

        if (lines[0].startsWith("- ")) {
          // A wrapped item continues onto the next line, so fold any line that
          // isn't a new bullet back into the item above it.
          const items = lines.reduce<string[]>((acc, line) => {
            if (line.startsWith("- ")) acc.push(line.slice(2));
            else if (acc.length) acc[acc.length - 1] += ` ${line.trim()}`;
            return acc;
          }, []);

          return (
            <ul key={key} className="mt-6 space-y-2.5">
              {items.map((item, j) => (
                <li key={`${key}-${j}`} className="flex gap-3 text-base leading-relaxed text-subtle">
                  <span aria-hidden="true" className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-[var(--hairline-strong)]" />
                  <span>{inline(item, `${key}-${j}`)}</span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={key} className="mt-6 text-base leading-relaxed text-subtle first:mt-0">
            {inline(lines.join(" "), key)}
          </p>
        );
      })}
    </div>
  );
}
