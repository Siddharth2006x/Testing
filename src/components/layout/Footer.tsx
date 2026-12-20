import { SocialRail } from "@/components/layout/SocialRail";
import { Icon } from "@/components/ui/Icon";
import { navItems } from "@/data/nav";
import { footer, profile } from "@/data/profile";

export function Footer() {
  const year = 2026;

  return (
    <footer className="relative mt-10 border-t border-white/8">
      <div
        aria-hidden
        className="hairline absolute inset-x-0 top-0 h-px"
      />
      <div className="mx-auto w-full max-w-[80rem] px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl border border-cyan/30 bg-linear-to-br from-electric/45 via-electric/20 to-cyan/25 font-display text-[0.95rem] font-bold text-white">
                S
              </span>
              <span className="font-display text-[0.82rem] font-semibold tracking-[0.3em] text-white uppercase">
                {profile.fullName}
              </span>
            </div>
            <p className="max-w-sm text-sm text-muted">{footer.identity}</p>
            <p className="text-gradient-soft text-sm font-medium">
              {footer.tagline}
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
                  <a
                    href={item.href}
                    className="text-muted transition-colors duration-300 hover:text-cyan"
                  >
                    {item.label}
                  </a>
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
                <Icon name="mapPin" className="mt-0.5 size-4 shrink-0 text-cyan/80" />
                <span>{profile.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="brain" className="mt-0.5 size-4 shrink-0 text-cyan/80" />
                <span>{profile.specialisation}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="mail" className="mt-0.5 size-4 shrink-0 text-cyan/80" />
                {profile.email ? (
                  <a
                    href={`mailto:${profile.email}`}
                    className="transition-colors duration-300 hover:text-cyan"
                  >
                    {profile.email}
                  </a>
                ) : (
                  <span className="text-muted/70">
                    No public address published — use the social links
                  </span>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/8 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.7rem] tracking-wide text-muted/80">
            © {year} {profile.displayName}. All Rights Reserved.
          </p>
          <p className="text-[0.75rem] text-muted/70">{footer.note}</p>
          <a
            href="#home"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[0.75rem] text-muted transition-colors duration-300 hover:border-cyan/40 hover:text-white"
          >
            <Icon
              name="arrowDown"
              className="size-3.5 rotate-180 transition-transform duration-300 group-hover:-translate-y-0.5"
            />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
