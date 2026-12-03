
"use client";

import {
    CalendarDays,
    Layers3,
    UsersRound,
    ShieldCheck,
    User2,
    UserRoundGroup,
} from "lucide-react";

const stats = [
    {
        value: "15+",
        label: "Years of Experience",
        icon: CalendarDays,
    },
    {
        value: "5000+",
        label: "Projects Delivered",
        icon: Layers3,
    },
    {
        value: "1,000+",
        label: "Happy Clients",
        icon: UsersRound,
    },
    {
        value: "100%",
        label: "Quality Focus",
        icon: ShieldCheck,
    },
    {
        value: "150+",
        label: "Employees",
        icon: UserRoundGroup,
    },
];

export default function StatsSection() {
    return (
        <section className="w-full overflow-hidden bg-white">

            {/* Top Border */}
            <div className="h-px bg-[#E2E8F0]" />

            {/* Marquee Strip */}
            <div className="stats-marquee overflow-hidden py-2">

                <div className="stats-track flex w-max">

                    {[0, 1, 2, 3].map((group) => (
                        <div
                            key={group}
                            className="flex shrink-0 items-center"
                            aria-hidden={group !== 0}
                        >
                            {stats.map((stat, index) => {
                                const Icon = stat.icon;

                                return (
                                    <div
                                        key={index}
                                        className="flex shrink-0 items-center gap-5 px-7 sm:px-10 lg:px-14"
                                    >
                                        <Icon
                                            size={21}
                                            strokeWidth={1.8}
                                            className="shrink-0 text-[#F58220]"
                                        />

                                        <span className="whitespace-nowrap text-xl font-extrabold tracking-tight text-[#102A43] sm:text-2xl">
                                            {stat.value}
                                        </span>

                                        <span className="whitespace-nowrap text-xs font-medium text-[#718096] sm:text-sm">
                                            {stat.label}
                                        </span>

                                        {/* Separator */}
                                        <span className="ml-5 h-7 w-px bg-[#E2E8F0] sm:ml-9" />
                                    </div>
                                );
                            })}
                        </div>
                    ))}

                </div>
            </div>

            {/* Bottom Border */}
            <div className="h-px bg-[#E2E8F0]" />

            <style jsx global>{`
                .stats-track {
                    animation: stats-marquee 35s linear infinite;
                    width: max-content;
                }

                .stats-marquee:hover .stats-track {
                    animation-play-state: paused;
                }

                @keyframes stats-marquee {
                    from {
                        transform: translateX(0);
                    }
                    to {
                        transform: translateX(-25%);
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .stats-track {
                        animation: none;
                    }
                }
            `}</style>

        </section>
    );
}
