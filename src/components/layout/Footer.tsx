import Link from "next/link";

import { BackToTop } from "@/components/layout/BackToTop";
import { SocialRail } from "@/components/layout/SocialRail";
import { Icon } from "@/components/ui/Icon";
import { navItems } from "@/data/nav";
import { footer, profile } from "@/data/profile";

export function Footer() {
  return (
    <footer
      data-print-hide
      className="relative mt-20 px-4 pb-8 sm:px-6 sm:pb-10"
    >
      <div className="glass-smoked mx-auto w-full max-w-[86rem] overflow-hidden rounded-[2rem] p-7 sm:rounded-[2.5rem] sm:p-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="relative grid size-10 place-items-center overflow-hidden rounded-2xl border border-gold/45 bg-[linear-gradient(150deg,rgba(255,240,205,0.22)_0%,rgba(217,169,40,0.16)_45%,rgba(8,8,8,0.6)_100%)] shadow-[inset_0_1px_0_rgba(255,246,226,0.4)]">
                <span aria-hidden className="absolute inset-0 rounded-2xl bg-gold/28 blur-md" />
                <span className="font-serif relative text-[1.2rem] leading-none font-semibold text-gold-light">
                  S
                </span>
              </span>
              <span className="font-display text-[0.8rem] font-semibold tracking-[0.26em] text-fg uppercase">
                {profile.fullName}
              </span>
            </div>
            <p className="max-w-sm text-sm text-muted">{footer.identity}</p>
            <p className="font-serif text-lg">
              <span className="text-gradient">{profile.brandStatement}</span>
            </p>
            <p className="max-w-sm text-[0.82rem] leading-relaxed text-muted/80">
              {profile.brandSupport}
            </p>
            <SocialRail orientation="horizontal" className="pt-1" />
          </div>

          <nav aria-label="Footer" className="space-y-3">
            <h2 className="font-mono text-[0.65rem] tracking-[0.24em] text-muted uppercase">
              Navigate
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-muted transition-colors duration-300 hover:text-gold-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-3">
            <h2 className="font-mono text-[0.65rem] tracking-[0.24em] text-muted uppercase">
              Details
            </h2>
            <ul className="space-y-3 text-sm text-muted">
              <li className="flex items-start gap-2.5">
                <Icon name="mapPin" className="mt-0.5 size-4 shrink-0 text-gold/80" />
                <span>{profile.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="brain" className="mt-0.5 size-4 shrink-0 text-gold/80" />
                <span>{profile.specialisation}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="mail" className="mt-0.5 size-4 shrink-0 text-gold/80" />
                <a
                  href={`mailto:${profile.email}`}
                  className="transition-colors duration-300 hover:text-gold-light"
                >
                  {profile.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-gold/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.7rem] tracking-wide text-muted/80">
            © {new Date().getFullYear()} {profile.displayName}. All rights reserved.
          </p>
          <p className="text-[0.75rem] text-muted/70">{footer.note}</p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
