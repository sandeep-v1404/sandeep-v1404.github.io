import { ArrowUpRight } from "lucide-react";
import { RichText, SectionHeading, Tag, external } from "@/components/ui";
import { CASE_STUDIES, type CaseStudy } from "@/lib/content";

export function CaseStudies() {
  return (
    <section id="case-studies" className="border-t py-20 sm:py-28">
      <div className="container-page space-y-12 sm:space-y-16">
        <SectionHeading
          index="03"
          label="Case studies"
          title={
            <>
              Two problems, <em className="text-signal">up close</em>.
            </>
          }
          description="The constraints, the debugging and the decisions behind the work I'm proudest of."
        />
        <div className="space-y-16 sm:space-y-20">
          {CASE_STUDIES.map((c, i) => (
            <Study key={c.id} study={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Study({ study: c, index }: { study: CaseStudy; index: number }) {
  return (
    <article
      id={c.id}
      aria-labelledby={`${c.id}-title`}
      className="grid gap-10 border-t border-ink pt-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16"
    >
      {/* Brief */}
      <header data-reveal className="space-y-6 lg:sticky lg:top-24 lg:self-start">
        <p className="label flex items-center gap-3 text-muted">
          <span className="text-signal">03.{index + 1}</span>
          {c.kicker}
        </p>
        <h3 id={`${c.id}-title`} className="display text-3xl text-balance sm:text-4xl">
          {c.title}
        </h3>
        <p className="text-base leading-relaxed text-muted">
          <RichText text={c.context} />
        </p>
        <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
          {c.stack.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </ul>
        {c.link && (
          <a href={c.link.href} {...external} className="label group inline-flex items-center gap-2 text-ink">
            <span className="link-underline">{c.link.label}</span>
            <ArrowUpRight className="size-3.5 transition-transform motion-safe:group-hover:rotate-45" aria-hidden />
          </a>
        )}
      </header>

      {/* Steps + takeaway */}
      <div data-reveal className="space-y-8">
        <p className="label text-muted">{c.stepsLabel}</p>
        <ol className="border-t">
          {c.steps.map((s, i) => (
            <li key={s.title} className="grid gap-2 border-b py-6 sm:grid-cols-[3rem_1fr] sm:gap-4">
              <span className="font-mono text-sm text-signal tabular">{String(i + 1).padStart(2, "0")}</span>
              <div className="space-y-2">
                <h4 className="text-lg font-medium">{s.title}</h4>
                <p className="text-[0.95rem] leading-relaxed text-muted">
                  <RichText text={s.text} />
                </p>
              </div>
            </li>
          ))}
        </ol>
        <blockquote className="border-l-4 border-signal-fill pl-6">
          <p className="font-display text-xl leading-snug font-medium tracking-tight text-balance sm:text-2xl">{c.takeaway}</p>
        </blockquote>
      </div>
    </article>
  );
}
