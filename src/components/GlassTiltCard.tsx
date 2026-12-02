
"use client";

import {
    useRef,
    type ReactNode,
    type MouseEvent,
} from "react";

interface GlassTiltCardProps {
    children: ReactNode;
    className?: string;
}

export function GlassTiltCard({
    children,
    className = "",
}: GlassTiltCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (
        event: MouseEvent<HTMLDivElement>
    ) => {
        const card = cardRef.current;

        if (!card) return;

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    const handleMouseLeave = () => {
        if (cardRef.current) {
            cardRef.current.style.transform =
                "perspective(1000px) rotateX(0deg) rotateY(0deg)";
        }
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`transition-transform duration-300 ease-out ${className}`}
            style={{
                transformStyle: "preserve-3d",
            }}
        >
            {children}
        </div>
    );
}
