
"use client";

import {
    ArrowRight,
    CalendarDays,
    ClipboardList,
    Hammer,
    PackageCheck,
    Store,
    CheckCircle2,
} from "lucide-react";

const steps = [
    {
        time: "BEFORE THE WEEKEND",
        title: "Layout & Production",
        description:
            "We measure your shop, prepare a self-service layout and manufacture every rack in our factory.",
        image: "/products/2.webp",
        imageAlt: "Dark grey double-sided supermarket gondola rack with green shelf edges",
        icon: ClipboardList,
        number: "01",
    },
    {
        time: "SATURDAY NIGHT",
        title: "Old Fittings Out",
        description:
            "After closing, existing shelves are removed and the shop is prepared for the new display setup.",
        image: "/products/3.webp",
        imageAlt: "Black and white multi-tier grocery wall shelving rack for retail stores",
        icon: Hammer,
        number: "02",
    },
    {
        time: "SUNDAY",
        title: "New Grocery Racks In",
        description:
            "Our installation team positions, levels and installs your new grocery racks with shelf price strips.",
        image: "/products/7.webp",
        imageAlt: "Blue and white double-sided grocery gondola rack with multiple display shelves",
        icon: PackageCheck,
        number: "03",
    },
    {
        time: "MONDAY MORNING",
        title: "Open as Self-Service",
        description:
            "Arrange your products shelf by shelf and welcome customers to your newly organized grocery store.",
        image: "/products/19.webp",
        imageAlt: "White supermarket gondola shelving rack with yellow side panels",
        icon: Store,
        number: "04",
    },
];

export default function WeekendInstallation() {
    return (
        <section
            id="weekend-installation"
            className="relative w-full overflow-hidden bg-[#102A43] py-8 text-white sm:py-10"
        >
            {/* Background Decoration */}
            <div className="pointer-events-none absolute -right-40 -top-40 h-[400px] w-[400px] rounded-full bg-[#F58220]/10 blur-[100px]" />

            <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

                {/* Heading */}
                <div className="mb-8 max-w-[800px]">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F58220]">
                        <CalendarDays size={16} />
                        Minimal Store Closure
                    </span>

                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[46px]">
                        Grocery Racks Fitted{" "}
                        <br />
                        <span className="text-[#F58220]">
                            Over a Weekend
                        </span>
                    </h2>

                    <p className="mt-2 max-w-[700px] text-sm leading-7 text-slate-300 sm:text-base lg:text-[17px]">
                        Most grocery shop owners cannot afford to close
                        their stores for a week. We manufacture your racks
                        in advance and plan the installation in a convenient
                        time window.
                    </p>
                </div>

                {/* Timeline Cards */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                    {steps.map((step, index) => {
                        const Icon = step.icon;
                        const isLast = index === steps.length - 1;

                        return (
                            <div
                                key={step.number}
                                className={`group overflow-hidden rounded-2xl border border-white/10 transition-all duration-500 hover:-translate-y-2 hover:border-[#F58220]/70 hover:shadow-[0_15px_40px_rgba(0,0,0,0.2)] ${isLast
                                    ? "bg-[#172F49] text-[#fff]"
                                    : "bg-[#fff] text-[#102A43]"
                                    }`}
                            >
                                {/* Image */}
                                <div className="relative overflow-hidden border-b border-white/10 aspect-[4/4]">

                                    <img
                                        src={step.image}
                                        alt={step.imageAlt}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />

                                    {/* <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/80 via-transparent to-transparent" /> */}

                                    {/* Number */}
                                    <span className="absolute left-2 top-2 flex h-8 w-8 items-center justify-center rounded-lg bg-[#F58220] text-sm font-extrabold text-[#102A43]">
                                        {step.number}
                                    </span>

                                    {/* Icon */}
                                    <div className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-xl border border-white/20 bg-[#102A43]/80 text-[#F58220] backdrop-blur-sm">
                                        <Icon size={22} />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex flex-col px-3 py-4">

                                    <span
                                        className={`mb-2 text-[11px] font-extrabold tracking-[0.12em] ${isLast
                                            ? "text-[#F58220]/890"
                                            : "text-[#F58220]"
                                            }`}
                                    >
                                        {step.time}
                                    </span>

                                    <h3 className="text-xl font-extrabold leading-snug">
                                        {step.title}
                                    </h3>

                                    <p
                                        className={`mt-3 text-sm leading-6 ${isLast
                                            ? "text-[#fff]/80"
                                            : "text-[#102A43]/80"
                                            }`}
                                    >
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}

                </div>
            </div>
        </section>
    );
}
