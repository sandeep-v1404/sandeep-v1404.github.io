import { SectionHeading } from "@/components/ui";
import { SKILLS } from "@/lib/content";

export function Skills() {
  return (
    <section id="skills" className="bg-band py-20 text-on-band sm:py-28">
      <div className="container-page space-y-12 sm:space-y-16">
        <SectionHeading
          tone="ink"
          index="05"
          label="Toolkit"
          title={
            <>
              The tools I <em className="text-signal-bright">reach for</em>.
            </>
          }
          description="Front-end first, comfortable across the stack: from component libraries and state to REST/GraphQL APIs, PostgreSQL schemas and CI."
        />
        <div className="grid border-t border-line-dark sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((g, i) => (
            <div
              key={g.group}
              data-reveal
              className={[
                "space-y-6 py-8 sm:px-6 lg:px-8",
                i % 2 === 0 ? "sm:pl-0" : "sm:border-l sm:border-line-dark",
                i === 0 ? "lg:pl-0" : "",
                i > 0 ? "border-t border-line-dark sm:border-t-0" : "",
                i >= 2 ? "sm:border-t lg:border-t-0" : "",
                i === 2 ? "lg:border-l lg:pl-8" : "",
                i === 3 ? "lg:pr-0" : "",
              ].join(" ")}
            >
              <div className="flex items-baseline justify-between">
                <h3 className="display text-3xl">{g.group}</h3>
                <span className="label text-signal-bright">{String(g.items.length).padStart(2, "0")}</span>
              </div>
              <ul className="space-y-2.5">
                {g.items.map((s) => (
                  <li key={s} className="flex items-center gap-3 font-mono text-sm text-muted-dark">
                    <span aria-hidden className="h-px w-3 bg-line-dark" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
