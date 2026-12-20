/**
 * The environment the glass sits inside.
 *
 * Every layer here is deliberately behind `-z-10` so the glass surfaces above
 * have something real to refract: an obsidian core, drifting golden ambient
 * light, a technical grid and a vignette that keeps the edges cinematic.
 *
 * Gold is kept to low-opacity radial light — never a flat gold fill — so the
 * black stays dominant and the warmth reads as illumination.
 */
export function Backdrop() {
  return (
    <div
      aria-hidden
      data-print-hide
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Base depth gradient — obsidian black into a warm charcoal core */}
      <div className="absolute inset-0 bg-[radial-gradient(125%_85%_at_50%_-12%,#1b1508_0%,#0b0906_42%,#050505_100%)]" />

      {/* Golden ambient light that drifts behind the whole experience */}
      <div className="aurora absolute inset-0 opacity-60 blur-[50px]" />

      {/* Fine technical grid */}
      <div className="grain absolute inset-0 opacity-[0.3] [mask-image:radial-gradient(80%_60%_at_50%_20%,#000_0%,transparent_75%)]" />

      {/* Scanning horizontal lines */}
      <div className="absolute inset-0 bg-[repeating-linear-gradient(to_bottom,transparent_0px,transparent_3px,rgba(217,169,40,0.03)_4px)] opacity-60" />

      {/* Ambient orbs — the only strong gold here, and heavily blurred */}
      <div className="animate-pulse-glow absolute -top-40 left-[8%] h-[34rem] w-[34rem] rounded-full bg-gold/14 blur-[130px]" />
      <div
        className="animate-pulse-glow absolute top-[28%] right-[-6%] h-[28rem] w-[28rem] rounded-full bg-gold-glow/10 blur-[140px]"
        style={{ animationDelay: "1.6s" }}
      />
      <div
        className="animate-pulse-glow absolute bottom-[-12%] left-[32%] h-[30rem] w-[30rem] rounded-full bg-gold-light/8 blur-[150px]"
        style={{ animationDelay: "3.2s" }}
      />

      {/* Vignette + bottom fade */}
      <div className="absolute inset-0 bg-[radial-gradient(75%_60%_at_50%_45%,transparent_18%,rgba(5,5,5,0.8)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-72 bg-linear-to-t from-obsidian to-transparent" />
    </div>
  );
}
