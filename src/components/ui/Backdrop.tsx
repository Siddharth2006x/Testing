/**
 * The environment the glass sits inside.
 *
 * Every layer here is deliberately behind `-z-10` so the glass surfaces above
 * have something real to refract: a deep navy core, drifting aurora ribbons,
 * a technical grid and a vignette that keeps the edges cinematic.
 */
export function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base depth gradient — midnight black into dark navy */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,#0b1b3d_0%,#04070f_45%,#01030a_100%)]" />

      {/* Aurora ribbons — slow, soft, low-contrast light */}
      <div className="aurora absolute inset-0 opacity-70 blur-[40px]" />

      {/* Fine technical grid */}
      <div className="grain absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(80%_60%_at_50%_20%,#000_0%,transparent_75%)]" />

      {/* Scanning horizontal lines */}
      <div className="absolute inset-0 bg-[repeating-linear-gradient(to_bottom,transparent_0px,transparent_3px,rgba(121,174,255,0.035)_4px)] opacity-60" />

      {/* Ambient orbs */}
      <div className="animate-pulse-glow absolute -top-40 left-[8%] h-[34rem] w-[34rem] rounded-full bg-electric/20 blur-[120px]" />
      <div
        className="animate-pulse-glow absolute top-[28%] right-[-6%] h-[28rem] w-[28rem] rounded-full bg-cyan/14 blur-[130px]"
        style={{ animationDelay: "1.6s" }}
      />
      <div
        className="animate-pulse-glow absolute bottom-[-12%] left-[32%] h-[30rem] w-[30rem] rounded-full bg-violet/10 blur-[140px]"
        style={{ animationDelay: "3.2s" }}
      />

      {/* Vignette + bottom fade */}
      <div className="absolute inset-0 bg-[radial-gradient(75%_60%_at_50%_45%,transparent_20%,rgba(2,4,11,0.75)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-72 bg-linear-to-t from-void to-transparent" />
    </div>
  );
}
