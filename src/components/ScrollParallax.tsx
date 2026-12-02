
"use client";

import {
    useEffect,
    useRef,
    type ReactNode,
} from "react";

interface ScrollParallaxProps {
    children: ReactNode;
    offset?: number;
    className?: string;
}

export function ScrollParallax({
    children,
    offset = 20,
    className = "",
}: ScrollParallaxProps) {
    const elementRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = elementRef.current;

        if (!element) return;

        let frame = 0;

        const updatePosition = () => {
            cancelAnimationFrame(frame);

            frame = requestAnimationFrame(() => {
                const rect = element.getBoundingClientRect();
                const viewportHeight = window.innerHeight;

                const progress =
                    (rect.top + rect.height / 2 - viewportHeight / 2) /
                    viewportHeight;

                const movement = progress * offset;

                element.style.transform = `translate3d(0, ${movement}px, 0)`;
            });
        };

        updatePosition();

        window.addEventListener("scroll", updatePosition, {
            passive: true,
        });

        window.addEventListener("resize", updatePosition);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", updatePosition);
            window.removeEventListener("resize", updatePosition);
        };
    }, [offset]);

    return (
        <div ref={elementRef} className={className}>
            {children}
        </div>
    );
}
