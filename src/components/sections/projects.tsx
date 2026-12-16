import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/brand-icons";
import { RichText, SectionHeading, Tag, btn, external } from "@/components/ui";
import { FEATURED_PROJECT as F, MORE_PROJECTS, PROFILE, PROJECTS, type Project } from "@/lib/content";

export function Projects() {
  return (
    <section id="projects" className="border-t bg-paper-2/60 py-20 sm:py-28">
      <div className="container-page space-y-12 sm:space-y-16">
        <SectionHeading
          index="04"
          label="Selected work"
          title={
            <>
              Things I&apos;ve <em className="text-signal">built</em> and shipped.
            </>
          }
          aside={
            <a href={PROFILE.github} {...external} className={btn.outline}>
              <GitHubIcon className="size-4" /> All repositories
            </a>
          }
        />

        {/* Flagship */}
        <article data-reveal className="grid overflow-hidden rounded-xl bg-band text-on-band lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-8 p-6 sm:p-10 lg:p-12">
            <p className="label flex flex-wrap items-center gap-3 text-muted-dark">
              <span className="rounded-sm bg-signal-fill px-2 py-1 text-on-signal">Featured</span>
              <span>Live product</span>
              <span aria-hidden>·</span>
              <span>{F.date}</span>
            </p>
            <div className="space-y-3">
              <h3 className="display text-4xl sm:text-6xl">{F.title}</h3>
              <p className="text-lg text-on-band/90">{F.tagline}</p>
              <p className="max-w-xl text-[0.95rem] leading-relaxed text-muted-dark">{F.context}</p>
            </div>
            <ul className="space-y-3.5">
              {F.points.map((p) => (
                <li key={p} className="flex gap-3 text-[0.95rem] leading-relaxed text-muted-dark">
                  <span aria-hidden className="mt-[0.7rem] h-px w-3 shrink-0 bg-signal-bright" />
                  <span>
                    <RichText text={p} tone="ink" />
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              {F.live && (
                <a href={F.live} {...external} className={btn.signal}>
                  Visit {F.live.replace(/^https?:\/\//, "")} <ArrowUpRight className="size-4" aria-hidden />
                </a>
              )}
              <a href="#urban-escape" className={btn.outlineDark}>
                Read the case study
              </a>
            </div>
          </div>

          {/* Spec sheet */}
          <aside className="flex flex-col border-t border-line-dark bg-band-2 lg:border-t-0 lg:border-l" aria-label="Project facts">
            <p className="label border-b border-line-dark px-6 py-4 text-muted-dark sm:px-10">Spec sheet</p>
            <dl className="flex-1">
              {F.highlights.map((h) => (
                <div key={h.label} className="flex items-end justify-between gap-6 border-b border-line-dark px-6 py-6 sm:px-10">
                  <dt className="max-w-[12rem] text-sm leading-snug text-muted-dark">{h.label}</dt>
                  <dd className="display tabular text-5xl text-signal-bright">{h.value}</dd>
                </div>
              ))}
            </dl>
            <div className="space-y-3 border-b border-line-dark px-6 py-6 sm:px-10">
              <p className="label text-muted-dark">Staff modules</p>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-on-band/85">
                {F.modules.map((m) => (
                  <li key={m} className="flex items-center gap-2">
                    <span aria-hidden className="size-1 shrink-0 bg-signal-bright" />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-3 px-6 py-6 sm:px-10">
              <p className="label text-muted-dark">Stack</p>
              <ul className="flex flex-wrap gap-1.5">
                {F.stack.map((s) => (
                  <Tag key={s} tone="ink">
                    {s}
                  </Tag>
                ))}
              </ul>
            </div>
          </aside>
        </article>

        {/* Other projects */}
        <div className="grid border-t border-ink md:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <ProjectColumn key={p.title} project={p} index={i} />
          ))}
        </div>

        {/* Archive */}
        <div data-reveal className="space-y-4">
          <p className="label text-muted">Earlier projects</p>
          <ul className="border-t">
            {MORE_PROJECTS.map((p) => {
              const href = p.live ?? p.repo;
              return (
                <li key={p.title} className="border-b">
                  <a
                    href={href}
                    {...external}
                    className="group grid items-baseline gap-2 py-5 transition-colors hover:bg-paper-2/60 sm:grid-cols-[14rem_1fr_auto_auto] sm:gap-8 sm:px-3"
                  >
                    <span className="font-display text-xl font-semibold tracking-tight group-hover:text-signal">{p.title}</span>
                    <span className="text-sm text-muted">{p.tagline}</span>
                    <span className="label text-muted">{p.stack.join(" · ")}</span>
                    <span className="label hidden items-center gap-2 text-muted sm:flex">
                      {p.date}
                      <ArrowUpRight className="size-4 transition-transform group-hover:text-signal motion-safe:group-hover:rotate-45" aria-hidden />
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ProjectColumn({ project: p, index }: { project: Project; index: number }) {
  const href = p.repo ?? p.live;
  return (
    <article
      data-reveal
      className={[
        "flex flex-col gap-6 py-8 md:px-6 lg:px-8",
        index === 0 ? "md:pl-0 lg:pl-0" : "border-t md:border-t-0 md:border-l",
        index === PROJECTS.length - 1 ? "md:pr-0 lg:pr-0" : "",
      ].join(" ")}
    >
      <div className="label flex justify-between text-muted">
        <span className="text-signal">04.{index + 1}</span>
        <span>{p.date}</span>
      </div>
      <div className="space-y-2">
        <h3 className="display text-3xl">
          {href ? (
            <a href={href} {...external} className="hover:text-signal">
              {p.title}
            </a>
          ) : (
            p.title
          )}
        </h3>
        <p className="text-sm text-muted">{p.tagline}</p>
      </div>
      <ul className="flex-1 space-y-3">
        {p.points.map((pt) => (
          <li key={pt} className="flex gap-3 text-sm leading-relaxed text-muted">
            <span aria-hidden className="mt-[0.6rem] h-px w-3 shrink-0 bg-signal" />
            <span>
              <RichText text={pt} />
            </span>
          </li>
        ))}
      </ul>
      <ul className="flex flex-wrap gap-1.5">
        {p.stack.map((s) => (
          <Tag key={s}>{s}</Tag>
        ))}
      </ul>
      {p.repo && (
        <a href={p.repo} {...external} className="label group inline-flex items-center gap-2 self-start text-ink">
          <GitHubIcon className="size-4" />
          <span className="link-underline">Source code</span>
          <ArrowUpRight className="size-3.5 transition-transform motion-safe:group-hover:rotate-45" aria-hidden />
        </a>
      )}
      {!p.repo && p.live && (
        <a href={p.live} {...external} className="label group inline-flex items-center gap-2 self-start text-ink">
          {p.live.startsWith("https://github.com/") && <GitHubIcon className="size-4" />}
          <span className="link-underline">{p.liveLabel ?? "Visit"}</span>
          <ArrowUpRight className="size-3.5 transition-transform motion-safe:group-hover:rotate-45" aria-hidden />
        </a>
      )}
    </article>
  );
}
