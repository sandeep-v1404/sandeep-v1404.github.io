import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/brand-icons";
import { RichText, SectionHeading, Tag, external } from "@/components/ui";
import { EXPERIENCE } from "@/lib/content";

export function Experience() {
  return (
    <section id="experience" className="border-t bg-paper-2/60 py-20 sm:py-28">
      <div className="container-page space-y-12 sm:space-y-16">
        <SectionHeading
          index="02"
          label="Experience"
          title={
            <>
              Five teams, from open source to <em className="text-signal">production</em>.
            </>
          }
          description="Product companies and open-source projects, across web, mobile and back-end work."
        />

        <ol className="border-t border-ink">
          {EXPERIENCE.map((job, i) => (
            <li
              key={job.company}
              data-reveal
              className="grid gap-6 border-b py-10 lg:grid-cols-[13rem_1fr_minmax(0,1.6fr)] lg:gap-10"
            >
              {/* When */}
              <div className="label flex gap-4 text-muted lg:flex-col lg:gap-2">
                <span className="text-signal">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-ink">{job.period}</span>
                <span>{job.mode}</span>
              </div>

              {/* Who */}
              <div className="space-y-3">
                <h3 className="display text-4xl sm:text-5xl">
                  <a href={job.url} {...external} className="group hover:text-signal">
                    {job.company}
                    <ArrowUpRight
                      className="ml-1 inline size-5 align-top text-muted transition-transform group-hover:text-signal motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                      aria-hidden
                    />
                  </a>
                </h3>
                <p className="font-medium">{job.role}</p>
                <p className="text-sm text-muted">{job.note}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {job.current && (
                    <span className="label inline-flex items-center gap-2 rounded-full bg-ink px-3 py-1.5 text-paper">
                      <span className="size-1.5 rounded-full bg-signal-bright" aria-hidden /> Current
                    </span>
                  )}
                  {job.prsUrl && (
                    <a
                      href={job.prsUrl}
                      {...external}
                      className="label inline-flex items-center gap-2 rounded-full border border-ink/20 px-3 py-1.5 transition-colors hover:bg-ink hover:text-paper"
                    >
                      <GitHubIcon className="size-3.5" /> Merged PRs
                    </a>
                  )}
                </div>
              </div>

              {/* What */}
              <div className="space-y-6">
                <ul className="space-y-3.5">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[0.95rem] leading-relaxed text-muted">
                      <span aria-hidden className="mt-[0.7rem] h-px w-3 shrink-0 bg-signal" />
                      <span>
                        <RichText text={p} />
                      </span>
                    </li>
                  ))}
                </ul>
                <ul className="flex flex-wrap gap-1.5" aria-label={`${job.company} stack`}>
                  {job.stack.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
