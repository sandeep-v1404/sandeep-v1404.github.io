"use client";

import { useEffect, useState } from "react";
import { ArrowDownToLine, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { NAV, PROFILE } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Highlights the nav link of the section currently in the middle of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const sections = NAV.map((n) => document.querySelector<HTMLElement>(n.href)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return active;
}

export function SiteHeader() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b bg-paper/85 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only rounded-md bg-ink px-4 py-2 text-sm text-paper focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <div className="container-page flex h-16 items-center gap-6">
        <a href="#top" className="flex shrink-0 items-center gap-2" aria-label={`${PROFILE.name}, back to top`}>
          <span className="font-display text-[1.05rem] font-bold tracking-tight uppercase [font-stretch:90%]">{PROFILE.name}</span>
          <span aria-hidden className="size-2 bg-signal-fill" />
        </a>

        <nav className="ml-auto hidden items-center gap-6 lg:flex" aria-label="Main">
          {NAV.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? "true" : undefined}
              className={cn(
                "group flex items-baseline gap-1.5 text-sm transition-colors",
                active === item.href ? "text-ink" : "text-muted hover:text-ink",
              )}
            >
              <span className={cn("font-mono text-[0.65rem]", active === item.href ? "text-signal" : "text-muted/70")}>
                0{i + 1}
              </span>
              <span className="link-underline">{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-2">
          <ThemeToggle />
          <a
            href={PROFILE.resumeUrl}
            download="Sandeep-Valpasani-Resume.pdf"
            className="hidden h-9 items-center gap-2 rounded-md bg-ink px-4 text-sm text-paper transition-colors hover:bg-signal-fill hover:text-on-signal sm:inline-flex"
          >
            Résumé <ArrowDownToLine className="size-3.5" aria-hidden />
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center rounded-md border border-ink/15 transition-colors hover:bg-ink hover:text-paper lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      <div id="mobile-nav" hidden={!open} className="border-t bg-paper lg:hidden">
        <nav className="container-page flex flex-col py-2" aria-label="Mobile">
          {NAV.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-3 border-b py-4 last:border-b-0"
            >
              <span className="font-mono text-xs text-signal">0{i + 1}</span>
              <span className="display text-2xl">{item.label}</span>
            </a>
          ))}
          <a
            href={PROFILE.resumeUrl}
            download="Sandeep-Valpasani-Resume.pdf"
            onClick={() => setOpen(false)}
            className="my-3 inline-flex h-11 items-center justify-center gap-2 rounded-md bg-ink text-sm text-paper"
          >
            Download résumé <ArrowDownToLine className="size-4" aria-hidden />
          </a>
        </nav>
      </div>
    </header>
  );
}
