import Image from "next/image";
import { ArrowDownRight, ArrowDownToLine, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";
import { btn, external } from "@/components/ui";
import { EXPERIENCE, PROFILE, SKILLS, STATS } from "@/lib/content";

export function Hero() {
  const current = EXPERIENCE.find((e) => e.current);
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div aria-hidden className="graph-paper absolute inset-0 -z-10" />

      <div className="container-page pt-10 pb-14 sm:pt-16 lg:pt-20">
        {/* Meta line */}
        <div className="label flex flex-wrap items-center gap-x-6 gap-y-2 border-b pb-5 text-muted">
          <span>
            {PROFILE.role} · {PROFILE.specialty}
          </span>
          <span className="hidden h-px w-8 bg-line sm:block" aria-hidden />
          {current && (
            <span className="flex items-center gap-2 text-ink">
              <span className="relative flex size-2">
                <span className="ping-soft absolute inline-flex size-full rounded-full bg-signal" />
                <span className="relative inline-flex size-2 rounded-full bg-signal" />
              </span>
              Currently at {current.company}
            </span>
          )}
          <span className="ml-auto hidden sm:block">Portfolio · {new Date().getFullYear()}</span>
        </div>

        <div className="grid gap-12 pt-10 sm:pt-14 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
          {/* Statement */}
          <div className="space-y-10">
            <h1 className="display text-[3.4rem] text-balance sm:text-8xl xl:text-[7.25rem]">
              I build fast, reliable <em className="text-signal">web &amp; mobile</em> products.
            </h1>

            <div>
              <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Hi, I&apos;m <span className="font-medium text-ink">{PROFILE.name}</span>. {PROFILE.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a href="#projects" className={btn.ink}>
                See selected work <ArrowDownRight className="size-4" aria-hidden />
              </a>
              <a href={PROFILE.resumeUrl} download="Sandeep-Valpasani-Resume.pdf" className={btn.outline}>
                Résumé <ArrowDownToLine className="size-4" aria-hidden />
              </a>
              <div className="flex items-center gap-2 sm:ml-1">
                <a href={PROFILE.github} {...external} aria-label="GitHub profile" className={btn.icon}>
                  <GitHubIcon className="size-[1.1rem]" />
                </a>
                <a href={PROFILE.linkedin} {...external} aria-label="LinkedIn profile" className={btn.icon}>
                  <LinkedInIcon className="size-[1.1rem]" />
                </a>
                <a href={`mailto:${PROFILE.email}`} aria-label="Send me an email" className={btn.icon}>
                  <Mail className="size-[1.1rem]" />
                </a>
              </div>
            </div>
          </div>

          {/* Portrait, captioned like a figure */}
          <figure className="mx-auto w-full max-w-[20rem] self-end lg:max-w-[24rem]">
            <div className="relative aspect-[4/5]">
              {/* Offset frame, like a print mounted on paper */}
              <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-ink/25" />
              {/* Source is 460px square: shown at native size or below, cropped to keep the subject (right of frame) */}
              <Image
                src={PROFILE.photo}
                alt={`${PROFILE.name} at work on a laptop`}
                width={460}
                height={460}
                preload
                fetchPriority="high"
                className="relative size-full rounded-2xl object-cover object-[72%_center]"
              />
              <span className="absolute top-5 -left-4 grid size-20 -rotate-6 place-items-center rounded-full bg-signal text-center font-mono text-[0.6rem] leading-tight tracking-wider text-paper uppercase shadow-lg shadow-signal/25 sm:size-24">
                3+ yrs
                <br />
                shipping
              </span>
            </div>
            <figcaption className="label mt-6 flex justify-between border-t pt-3 text-muted">
              <span className="shrink-0 pr-4">Fig. 01</span>
              <span className="text-right">{PROFILE.focus.join(" / ")}</span>
            </figcaption>
          </figure>
        </div>

        {/* Stats */}
        <dl className="mt-16 grid grid-cols-2 border-t lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={[
                "flex flex-col gap-2 py-6 pr-4",
                i % 2 ? "border-l pl-5 sm:pl-8" : "",
                i === 2 ? "lg:border-l lg:pl-8" : "",
                i >= 2 ? "border-t lg:border-t-0" : "",
              ].join(" ")}
            >
              <dd className="display tabular text-6xl sm:text-7xl">{s.value}</dd>
              <dt className="label max-w-[14rem] leading-relaxed text-muted">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>

      <TechTicker items={SKILLS.flatMap((g) => g.items).slice(0, 22)} />
    </section>
  );
}

/** Slow-scrolling strip of technologies (duplicated once so the loop is seamless). */
function TechTicker({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-8 pr-8 font-mono text-sm tracking-wide whitespace-nowrap">
          {t}
          <span aria-hidden className="text-signal-bright">
            ✳
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="overflow-hidden bg-band py-4 text-on-band" aria-label="Technologies I work with">
      <div className="marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
