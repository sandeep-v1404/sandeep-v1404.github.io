import { ArrowUp } from "lucide-react";
import { external } from "@/components/ui";
import { PROFILE } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="bg-band text-muted-dark">
      <div className="container-page flex flex-col gap-6 border-t border-line-dark py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="label">
          © {new Date().getFullYear()} {PROFILE.name} · Built with Next.js &amp; Tailwind CSS ·{" "}
          <a href={`${PROFILE.github}/sandeep-v1404.github.io`} {...external} className="text-on-band link-underline">
            View source
          </a>
        </p>
        <a href="#top" className="label inline-flex items-center gap-2 text-on-band transition-colors hover:text-signal-bright">
          Back to top <ArrowUp className="size-3.5" aria-hidden />
        </a>
      </div>
    </footer>
  );
}
