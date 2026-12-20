import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  icon?: IconName;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  highlight,
  description,
  icon = "sparkles",
  align = "left",
  className,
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
      <span className="inline-flex w-fit items-center gap-2 rounded-full border border-cyan/25 bg-cyan/[0.07] px-3.5 py-1.5 text-[0.68rem] font-medium tracking-[0.24em] text-cyan uppercase">
        <Icon name={icon} className="size-3.5" />
        {eyebrow}
      </span>

      <h2
        id={id}
        className="max-w-3xl text-3xl leading-[1.08] font-semibold text-balance sm:text-4xl lg:text-[2.85rem]"
      >
        <span className="text-white">{title}</span>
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
