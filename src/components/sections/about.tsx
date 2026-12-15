import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/brand-icons";
import { SectionHeading, external } from "@/components/ui";
import { ACHIEVEMENTS, EDUCATION, EXPERIENCE, PROFILE } from "@/lib/content";

export function About() {
  const current = EXPERIENCE.find((e) => e.current);
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="container-page space-y-12 sm:space-y-16">
        <SectionHeading
          index="01"
          label="About"
          title={
            <>
              I care about the details that make software feel <em className="text-signal">solid</em>.
            </>
          }
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Story */}
          <article data-reveal className="flex flex-col justify-between gap-8 rounded-lg border bg-paper-3 p-6 sm:col-span-2 sm:p-8 lg:row-span-2">
            <div className="space-y-5 text-base leading-relaxed text-muted sm:text-[1.05rem]">
              <p>
                I like the hard middle of product work, where reliability, performance and UX meet. At{" "}
                <span className="text-ink">Track3D</span> I work on the Next.js platform for construction progress
                tracking: making large drone, 360-degree video and laser-scan uploads resumable across browser restarts,
                and building the user management and progress dashboards customers rely on.
              </p>
              <p>
                Before that I spent two years at <span className="text-ink">Safertek</span> shipping React Native apps
                and a shared component library for the UWareOne ERP suite. I started in open source, and I still treat
                tests as part of the feature: 350+ Jest cases in my current role.
              </p>
              <p>
                Outside work I build full products end to end, like{" "}
                <a href="#projects" className="text-ink underline decoration-signal decoration-2 underline-offset-4">
                  a travel agency&apos;s website and ERP
                </a>{" "}
                on Next.js and PostgreSQL.
              </p>
            </div>
            <ul className="label flex flex-wrap gap-x-5 gap-y-2 border-t pt-5 text-muted">
              {PROFILE.focus.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span aria-hidden className="size-1 rounded-full bg-signal" />
                  {f}
                </li>
              ))}
            </ul>
          </article>

          {/* Current role */}
          {current && (
            <a
              data-reveal
              href={current.url}
              {...external}
              className="group relative flex min-h-56 flex-col justify-between gap-6 rounded-lg bg-band p-6 text-on-band sm:col-span-2 sm:p-8"
            >
              <Corner />
              <p className="label text-signal-bright">Now · {current.period}</p>
              <div className="space-y-2">
                <h3 className="display text-4xl">{current.company}</h3>
                <p className="text-sm text-muted-dark">
                  {current.role} · {current.note}
                </p>
              </div>
            </a>
          )}

          {/* Open source */}
          <a
            data-reveal
            href={PROFILE.github}
            {...external}
            className="group relative flex min-h-56 flex-col justify-between gap-6 rounded-lg bg-signal-fill p-6 text-on-signal"
          >
            <Corner tone="signal" />
            <GitHubIcon className="size-6" />
            <div className="space-y-1">
              <p className="display text-6xl">57</p>
              <p className="text-sm leading-snug">Pull requests merged into Talawa API and WorkTez</p>
            </div>
          </a>

          {/* Education */}
          <a
            data-reveal
            href={EDUCATION.url}
            {...external}
            className="group relative flex min-h-56 flex-col justify-between gap-6 rounded-lg border bg-paper-2 p-6"
          >
            <Corner tone="paper" />
            <p className="label text-muted">Education</p>
            <div className="space-y-1.5">
              <p className="display text-5xl">9.0</p>
              <p className="text-sm leading-snug text-muted">
                CGPA · {EDUCATION.degree}, {EDUCATION.school} ({EDUCATION.period.slice(-4)})
              </p>
            </div>
          </a>

          {/* Achievements */}
          <div data-reveal className="rounded-lg border bg-paper-3 sm:col-span-2 lg:col-span-4">
            <p className="label border-b px-6 py-4 text-muted sm:px-8">Recognition</p>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
              {ACHIEVEMENTS.map((a, i) => (
                <li
                  key={a.title}
                  className={[
                    "space-y-1.5 px-6 py-5 sm:px-8",
                    i > 0 ? "border-t sm:border-t-0" : "",
                    i % 2 ? "sm:border-l" : "",
                    i >= 2 ? "sm:border-t lg:border-t-0" : "",
                    i === 2 ? "lg:border-l" : "",
                  ].join(" ")}
                >
                  <p className="font-display text-xl leading-tight font-semibold tracking-tight">
                    {a.url ? (
                      <a href={a.url} {...external} className="inline-flex items-start gap-1 hover:text-signal">
                        {a.title} <ArrowUpRight className="mt-1 size-4 shrink-0" aria-hidden />
                      </a>
                    ) : (
                      a.title
                    )}
                  </p>
                  <p className="text-sm text-muted">{a.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Corner arrow on clickable tiles. */
function Corner({ tone = "ink" }: { tone?: "ink" | "signal" | "paper" }) {
  const styles = {
    ink: "border-line-dark text-on-band group-hover:bg-signal-fill group-hover:text-on-signal group-hover:border-signal-fill",
    signal: "border-on-signal/25 text-on-signal group-hover:bg-on-signal group-hover:text-signal-fill",
    paper: "border-ink/15 text-ink group-hover:bg-ink group-hover:text-paper",
  }[tone];
  return (
    <span
      aria-hidden
      className={`absolute top-5 right-5 grid size-10 place-items-center rounded-md border transition-all motion-safe:group-hover:rotate-45 ${styles}`}
    >
      <ArrowUpRight className="size-4" />
    </span>
  );
}
