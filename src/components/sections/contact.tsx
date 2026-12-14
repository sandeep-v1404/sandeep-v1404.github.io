import { ArrowUpRight, ArrowDownToLine, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";
import { CopyButton } from "@/components/copy-button";
import { SectionLabel, btn, external } from "@/components/ui";
import { PROFILE } from "@/lib/content";

export function Contact() {
  const rows = [
    { label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}`, icon: Mail, ext: false },
    { label: "LinkedIn", value: `in/${PROFILE.linkedinHandle}`, href: PROFILE.linkedin, icon: LinkedInIcon, ext: true },
    { label: "GitHub", value: PROFILE.githubHandle, href: PROFILE.github, icon: GitHubIcon, ext: true },
    { label: "Résumé", value: "Download PDF", href: PROFILE.resumeUrl, icon: ArrowDownToLine, ext: false, download: true },
  ];
  return (
    <section id="contact" className="border-t border-line-dark bg-band pt-20 pb-16 text-on-band sm:pt-28">
      <div className="container-page grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <div data-reveal className="min-w-0 space-y-8">
          <SectionLabel index="06" tone="ink">
            Contact
          </SectionLabel>
          <h2 className="display text-[3.25rem] text-balance sm:text-8xl xl:text-9xl">
            Let&apos;s build something <em className="text-signal-bright">good</em>.
          </h2>
          <p className="max-w-lg text-lg leading-relaxed text-muted-dark">
            Hiring for a front-end or full-stack role, or have a product that needs building? My inbox is open.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${PROFILE.email}`} className={btn.signal}>
              Say hello <ArrowUpRight className="size-4" aria-hidden />
            </a>
            <CopyButton value={PROFILE.email} label="Copy email" />
          </div>
        </div>

        <ul data-reveal className="min-w-0 self-end border-t border-line-dark">
          {rows.map(({ label, value, href, icon: Icon, ext, download }) => (
            <li key={label} className="border-b border-line-dark">
              <a
                href={href}
                {...(ext ? external : {})}
                {...(download ? { download: "Sandeep-Valpasani-Resume.pdf" } : {})}
                className="group flex items-center gap-4 py-5 transition-colors hover:text-signal-bright"
              >
                <Icon className="size-4 text-muted-dark group-hover:text-signal-bright" />
                <span className="label w-20 text-muted-dark">{label}</span>
                <span className="min-w-0 flex-1 truncate text-base">{value}</span>
                <ArrowUpRight className="size-4 transition-transform motion-safe:group-hover:rotate-45" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
