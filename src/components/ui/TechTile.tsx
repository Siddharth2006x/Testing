import { TechLogo, type TechLogoName } from "@/components/ui/TechLogo";
import { cn } from "@/lib/utils";

type Props = {
  name: string;
  logo: TechLogoName;
  className?: string;
};

/**
 * A single capability tile: the hand-authored mark above its name on a smoked
 * glass plate. The mark is decorative, so the name carries the meaning.
 */
export function TechTile({ name, logo, className }: Props) {
  return (
    <div
      className={cn(
        "glass-smoked flex flex-col items-center gap-2.5 rounded-2xl px-2.5 py-4 text-center",
        className,
      )}
    >
      <TechLogo name={logo} className="size-8 shrink-0" />
      <span className="text-[0.72rem] leading-tight text-fg/85">{name}</span>
    </div>
  );
}
