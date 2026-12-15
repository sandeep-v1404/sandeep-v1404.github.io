import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { btn } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70vh] flex-col items-start justify-center gap-8 py-20">
      <p className="label text-signal">Error 404</p>
      <h1 className="display text-6xl uppercase sm:text-8xl">
        Nothing <em className="text-signal">here</em>.
      </h1>
      <p className="max-w-md text-lg text-muted">This page doesn&apos;t exist, or it moved when the site was rebuilt.</p>
      <Link href="/" className={btn.ink}>
        <ArrowLeft className="size-4" aria-hidden /> Back home
      </Link>
    </section>
  );
}
