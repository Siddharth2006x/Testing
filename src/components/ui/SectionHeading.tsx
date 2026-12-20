import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  id?: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  icon?: IconName;
  align?: "left" | "center";
  className?: string;
  /** `serif` switches the title to the engraved display face. */
  face?: "sans" | "serif";
};

/**
 * Section-level heading: a tracked gold eyebrow, a large title and an optional
 * lead. The eyebrow is the only place a gold chip is used, so it reads as a
 * label rather than decoration.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  highlight,
  description,
  icon,
  align = "left",
  className,
  face = "sans",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <Reveal
      className={cn(
        "flex flex-col gap-4",
        centered && "items-center text-center",
        className,
      )}
    >
      <span className="inline-flex w-fit items-center gap-2.5 font-mono text-[0.66rem] font-medium tracking-[0.32em] text-muted uppercase">
        {icon ? <Icon name={icon} className="size-3.5 text-gold" /> : null}
        {eyebrow}
      </span>

      <h2
        id={id}
        className={cn(
          "max-w-4xl text-balance",
          face === "serif"
            ? "font-serif text-4xl leading-[1.04] font-semibold sm:text-5xl lg:text-[3.6rem]"
            : "text-3xl leading-[1.06] font-semibold sm:text-4xl lg:text-[2.9rem]",
        )}
      >
        <span className="text-gradient">{title}</span>
        {highlight ? (
          <>
            {" "}
            <span className="text-gradient-soft">{highlight}</span>
          </>
        ) : null}
      </h2>

      {description ? (
        <p
          className={cn(
            "max-w-2xl text-sm leading-relaxed text-muted sm:text-base",
            centered && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
