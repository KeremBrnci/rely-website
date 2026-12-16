import { BlogRichText } from "@/components/marketing/blog/blog-rich-text";
import { cn } from "@/lib/utils";

type BlogArticleTableProps = {
  caption: string;
  headers: string[];
  rows: string[][];
};

export function BlogArticleTable({ caption, headers, rows }: BlogArticleTableProps) {
  return (
    <div
      className={cn(
        "overflow-x-auto rounded-shell",
        "border border-[color:var(--marketing-border-subtle)] bg-[color:var(--marketing-surface-elevated)]",
      )}
    >
      <table className="w-full min-w-[32rem] border-collapse text-left">
        <caption className="px-5 pt-4 text-left font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[color:var(--marketing-body-muted)] md:px-6">
          {caption}
        </caption>
        <thead>
          <tr className="border-b border-[color:var(--marketing-border-subtle)]">
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="px-5 py-3 align-bottom font-sans text-[13px] font-semibold leading-snug text-[color:var(--marketing-foreground-strong)] md:px-6"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr
              key={`${rowIndex}-${row[0]}`}
              className="border-b border-[color:var(--marketing-border-subtle)] last:border-b-0"
            >
              {row.map((cell, cellIndex) => {
                const Cell = cellIndex === 0 ? "th" : "td";
                return (
                  <Cell
                    key={`${rowIndex}-${cellIndex}`}
                    {...(cellIndex === 0 ? { scope: "row" as const } : {})}
                    className={cn(
                      "px-5 py-3 align-top text-pretty text-[14px] leading-[1.6] md:px-6",
                      cellIndex === 0
                        ? "font-medium text-[color:var(--marketing-foreground-strong)]"
                        : "text-[color:var(--marketing-body-readable)]",
                    )}
                  >
                    <BlogRichText text={cell} />
                  </Cell>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
