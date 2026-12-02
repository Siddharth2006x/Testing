import Link from "next/link";
import { Reveal } from "./Reveal";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  italicWord?: string;
  description: string;
  theme?: "dark" | "ivory";
  breadcrumbLabel?: string;
}

export function PageHeader({
  eyebrow,
  title,
  italicWord,
  description,
  breadcrumbLabel,
}: PageHeaderProps) {
  const renderTitle = () => {
    if (!italicWord || !title.includes(italicWord)) {
      return title;
    }
    const parts = title.split(italicWord);
    return (
      <>
        {parts[0]}
        <span className="italic text-bronze">{italicWord}</span>
        {parts.slice(1).join(italicWord)}
      </>
    );
  };

  return (
    <section className="relative overflow-hidden pb-12 pt-32 text-ivory sm:pb-16 sm:pt-40">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="ios-pill inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em]">
            <Link
              href="/"
              className="text-stone transition-colors hover:text-ivory"
            >
              Home
            </Link>
            <span className="text-bronze" aria-hidden="true">
              /
            </span>
            <span className="text-bronze">{breadcrumbLabel ?? eyebrow}</span>
          </div>

          <p className="mt-7 text-xs font-semibold uppercase tracking-[0.26em] text-bronze">
            {eyebrow}
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl font-normal leading-[1.06] sm:text-6xl lg:text-7xl">
            {renderTitle()}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone sm:text-lg">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
