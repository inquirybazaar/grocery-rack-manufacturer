
"use client";

import { useEffect, useRef, useState } from "react";

export default function StatCard({ stat, children }) {
    const [count, setCount] = useState(0);
    const cardRef = useRef(null);

    useEffect(() => {
        const element = cardRef.current;

        if (!element) return;

        const mediaQuery = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        if (mediaQuery.matches) {
            setCount(stat.value);
            return;
        }

        let animationFrame;
        let started = false;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting || started) return;

                started = true;

                const duration = 1200;
                let startTime = null;

                const animate = (timestamp) => {
                    if (!startTime) startTime = timestamp;

                    const progress = Math.min(
                        (timestamp - startTime) / duration,
                        1
                    );

                    const eased = 1 - Math.pow(1 - progress, 3);

                    setCount(
                        Math.floor(eased * stat.value)
                    );

                    if (progress < 1) {
                        animationFrame =
                            requestAnimationFrame(animate);
                    } else {
                        setCount(stat.value);
                    }
                };

                animationFrame = requestAnimationFrame(animate);
                observer.disconnect();
            },
            {
                threshold: 0.3,
            }
        );

        observer.observe(element);

        return () => {
            observer.disconnect();

            if (animationFrame) {
                cancelAnimationFrame(animationFrame);
            }
        };
    }, [stat.value]);

    return (
        <div
            ref={cardRef}
            className="relative overflow-hidden bg-[#FAFAF9] border border-[#E9E2D9] rounded-2xl min-h-[250px] md:min-h-[200px] flex flex-col items-center justify-center text-center p-4 group transition-all duration-500 hover:border-[#F58220] hover:shadow-lg"
        >
            {/* Background Number */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
                <span className="text-[90px] md:text-[140px] font-extrabold text-[#102A43]/[0.095] leading-none tracking-tight">
                    {stat.value}
                </span>
            </div>

            {/* Icon */}
            <div className="relative z-10 w-12 h-12 md:w-14 md:h-14 bg-white border border-[#E9E2D9] shadow-md rounded-2xl flex items-center justify-center mb-2 group-hover:-translate-y-1 transition-transform duration-300">
                {children}
            </div>

            {/* Animated Number */}
            <h3 className="relative z-10 text-4xl md:text-5xl font-bold text-[#102A43] tracking-tight tabular-nums">
                {count.toLocaleString("en-IN")}
                {stat.suffix}
            </h3>

            {/* Divider */}
            <div className="relative z-10 w-14 h-[2px] bg-[#F58220] my-2 group-hover:w-24 transition-all duration-500" />

            {/* Label */}
            <h4 className="relative z-10 text-lg md:text-xl font-semibold text-[#102A43]">
                {stat.label}
            </h4>

            {/* Description */}
            <p className="relative z-10 text-sm text-gray-500 mt-1">
                {stat.description}
            </p>
        </div>
    );
}
