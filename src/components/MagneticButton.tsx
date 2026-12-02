
"use client";

import {
    useRef,
    type ReactNode,
    type MouseEvent,
} from "react";

interface MagneticButtonProps {
    children: ReactNode;
}

export function MagneticButton({
    children,
}: MagneticButtonProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (
        event: MouseEvent<HTMLDivElement>
    ) => {
        const element = containerRef.current;

        if (!element) return;

        const rect = element.getBoundingClientRect();

        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;

        element.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
    };

    const handleMouseLeave = () => {
        if (containerRef.current) {
            containerRef.current.style.transform =
                "translate(0, 0)";
        }
    };

    return (
        <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="inline-block transition-transform duration-300 ease-out"
        >
            {children}
        </div>
    );
}
