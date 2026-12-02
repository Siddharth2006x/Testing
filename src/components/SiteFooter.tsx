import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const FOOTER_LINKS = [
  { label: "About", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Process", href: "/process" },
  { label: "Contacts", href: "/contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-t hairline-border bg-obsidian px-6 py-10 text-ivory sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="font-serif text-2xl">
            SkyOzark
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone">
            Architecture, interiors, and construction shaped around thoughtful
            everyday living.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-bronze">
            Explore
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
            {FOOTER_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-stone transition-colors hover:text-ivory"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-bronze">
            Start a conversation
          </p>
          <a
            href="mailto:skyozark@gmail.com"
            className="mt-4 inline-flex items-center gap-2 text-sm text-ivory transition-colors hover:text-bronze"
          >
            skyozark@gmail.com
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href="tel:+919791540113"
            className="mt-2 block text-sm text-stone transition-colors hover:text-ivory"
          >
            +91 97915 40113
          </a>
          <p className="mt-2 text-sm text-stone">Chennai, India</p>
        </div>
      </div>

      <div className="mx-auto mt-9 flex max-w-7xl flex-col gap-2 border-t hairline-border pt-5 text-xs text-stone sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} SkyOzark. All rights reserved.</span>
        <Link href="/" className="transition-colors hover:text-ivory">
          Back home ↑
        </Link>
      </div>
    </footer>
  );
}
