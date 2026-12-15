import { Fragment } from "react";
import { cn } from "@/lib/utils";

type Tone = "paper" | "ink";

/** Renders `**bold**` segments of trusted, local copy as <strong>. */
export function RichText({ text, tone = "paper" }: { text: string; tone?: Tone }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 ? (
          <strong key={i} className={cn("font-medium", tone === "ink" ? "text-on-band" : "text-ink")}>
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/** Mono section index, e.g. "(02) Experience". */
export function SectionLabel({ index, children, tone = "paper" }: { index: string; children: React.ReactNode; tone?: Tone }) {
  return (
    <p className={cn("label flex items-center gap-3", tone === "ink" ? "text-muted-dark" : "text-muted")}>
      <span className={tone === "ink" ? "text-signal-bright" : "text-signal"}>({index})</span>
      <span aria-hidden className={cn("h-px w-8", tone === "ink" ? "bg-line-dark" : "bg-line")} />
      {children}
    </p>
  );
}

/** Section opener: mono index, large serif title, optional intro and right-hand slot. */
export function SectionHeading({
  index,
  label,
  title,
  description,
  tone = "paper",
  aside,
  className,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: Tone;
  aside?: React.ReactNode;
  className?: string;
}) {
  const dark = tone === "ink";
  return (
    <div data-reveal className={cn("grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end", className)}>
      <div className="max-w-3xl space-y-5">
        <SectionLabel index={index} tone={tone}>
          {label}
        </SectionLabel>
        <h2 className={cn("display text-4xl text-balance sm:text-5xl lg:text-6xl", dark ? "text-on-band" : "text-ink")}>{title}</h2>
        {description && (
          <p className={cn("max-w-2xl text-base leading-relaxed sm:text-lg", dark ? "text-muted-dark" : "text-muted")}>
            {description}
          </p>
        )}
      </div>
      {aside}
    </div>
  );
}

/** Small technology tag. */
export function Tag({ children, tone = "paper" }: { children: React.ReactNode; tone?: Tone }) {
  return (
    <li
      className={cn(
        "rounded-sm border px-2 py-1 font-mono text-[0.7rem] leading-none tracking-wide",
        tone === "ink" ? "border-line-dark text-muted-dark" : "border-line bg-paper-3 text-muted",
      )}
    >
      {children}
    </li>
  );
}

/** Button styles shared across sections. */
export const btn = {
  ink: "inline-flex h-12 items-center justify-center gap-2 rounded-md bg-ink px-6 text-sm font-medium text-paper transition-colors hover:bg-signal focus-visible:outline-2 focus-visible:outline-offset-2",
  signal:
    "inline-flex h-12 items-center justify-center gap-2 rounded-md bg-signal-fill px-6 text-sm font-medium text-on-signal transition-colors hover:bg-on-band hover:text-band focus-visible:outline-2 focus-visible:outline-offset-2",
  outline:
    "inline-flex h-12 items-center justify-center gap-2 rounded-md border border-ink/20 px-6 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2",
  outlineDark:
    "inline-flex h-12 items-center justify-center gap-2 rounded-md border border-line-dark px-6 text-sm font-medium text-on-band transition-colors hover:border-on-band hover:bg-on-band hover:text-band focus-visible:outline-2 focus-visible:outline-offset-2",
  icon: "grid size-12 place-items-center rounded-md border border-ink/15 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2",
};

/** Props for links that leave the site. */
export const external = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Renders schema.org structured data; `<` is escaped so content can't close the script tag. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
