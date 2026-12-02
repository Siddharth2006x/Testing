import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SpatialBackdrop } from "@/components/SpatialBackdrop";

export default function NotFound() {
  return (
    <>
      <SpatialBackdrop src="/images/hero-horizon.jpg" />
      <section className="flex min-h-[75vh] items-center justify-center px-6 pt-28 text-center text-ivory">
      <div className="ios-glass-strong max-w-lg rounded-[32px] p-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-bronze">
          404 &mdash; Page Not Found
        </p>
        <h1 className="mt-3 font-serif text-4xl font-normal sm:text-5xl">
          Space Not Found
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-stone">
          The page you are looking for may have been moved or does not exist.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-bronze px-6 py-3 text-xs font-semibold text-obsidian transition-colors hover:bg-ivory"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </section>
    </>
  );
}
