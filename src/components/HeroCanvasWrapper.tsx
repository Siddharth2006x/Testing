
"use client";

export function HeroCanvasWrapper() {
    return (
        <div
            aria-hidden="true"
            className="absolute inset-0 z-0 overflow-hidden"
        >
            <div
                className="absolute inset-0 scale-105 bg-cover bg-center"
                style={{
                    backgroundImage: "url('/images/hero-horizon.jpg')",
                }}
            />

            <div className="absolute inset-0 bg-gradient-to-r from-obsidian/80 via-obsidian/40 to-obsidian/10" />

            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/75 via-transparent to-obsidian/10" />

            <div className="absolute inset-0 bg-black/5" />
        </div>
    );
}
