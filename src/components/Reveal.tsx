
"use client";

import {
    useEffect,
    useRef,
    useState,
    type ReactNode,
} from "react";

interface RevealProps {
    children: ReactNode;
    delay?: number;
    className?: string;
}

export function Reveal({
    children,
    delay = 0,
    className = "",
}: RevealProps) {
    const elementRef = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const element = elementRef.current;

        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.unobserve(element);
                }
            },
            {
                threshold: 0.12,
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={elementRef}
            className={className}
            style={{
                opacity: visible ? 1 : 0,
                transform: visible
                    ? "translateY(0)"
                    : "translateY(24px)",
                transition: `opacity 700ms ease ${delay}s, transform 700ms ease ${delay}s`,
            }}
        >
            {children}
        </div>
    );
}
