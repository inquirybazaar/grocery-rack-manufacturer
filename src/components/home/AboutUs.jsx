"use client";

import Image from "next/image";
import {
    Target,
    Eye,
    Headset,
    Award,
    BriefcaseBusiness,
    ArrowUpRight,
} from "lucide-react";

const stats = [
    {
        icon: Award,
        label: "Years of Excellence",
        value: 15,
        suffix: "+",
        description: "Experience that defines quality.",
    },
    {
        icon: BriefcaseBusiness,
        label: "Projects Completed",
        value: 5000,
        suffix: "+",
        description: "Delivering excellence across India.",
    },
];

import { useEffect, useState } from "react";

function StatCard({ stat }) {
    const [count, setCount] = useState(0);
    const Icon = stat.icon;

    useEffect(() => {
        let start = 0;
        const end = stat.value;
        const duration = 2000;
        const increment = 30;
        const steps = duration / increment;

        const timer = setInterval(() => {
            start += end / steps;

            if (start >= end) {
                setCount(end);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, increment);

        return () => clearInterval(timer);
    }, [stat.value]);

    return (
        <div className="relative overflow-hidden bg-[#FAFAF9] border border-[#E9E2D9] rounded-2xl min-h-[250px] md:min-h-[200px] flex flex-col items-center justify-center text-center p-4 group transition-all duration-500 hover:border-[#F58220] hover:shadow-lg">

            {/* Background Number */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
                <span className="text-[90px] md:text-[140px] font-extrabold text-[#102A43]/[0.095] leading-none tracking-tight">
                    {stat.value}
                </span>
            </div>

            {/* Icon */}
            <div className="relative z-10 w-12 h-12 md:w-14 md:h-14 bg-white border border-[#E9E2D9] shadow-md rounded-2xl flex items-center justify-center mb-2 group-hover:-translate-y-1 transition-transform duration-300">
                <Icon
                    size={29}
                    strokeWidth={1.6}
                    className="text-[#F58220]"
                />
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

export default function AboutUs() {
    return (
        <section className="py-15 bg-white">
            <div className="max-w-[1400px] mx-auto px-3">
                {/* Heading */}
                <div className="text-center mb-5 md:mb-10">
                    <span className="text-[#F58220] text-xs font-bold tracking-[4px] uppercase">
                        About Us
                    </span>

                    <h2 className="text-3xl md:text-5xl font-bold text-[#102A43] mt-2">
                        Building Better Retail Spaces
                        <br className="hidden md:block" />
                        <span className="text-[#F58220]">
                            With Smart Display Solutions
                        </span>
                    </h2>
                </div>

                {/* Main Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                    {/* Company Image */}
                    <div className="lg:col-span-2 flex flex-col gap-4">
                        <div className="relative h-[300px] md:h-[340px] rounded-2xl overflow-hidden group">
                            <Image
                                src="/2.webp"
                                alt="Arya Insulation Team"
                                fill
                                priority
                                className="object-cover group-hover:scale-105 transition-transform duration-700"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/60 to-transparent" />

                            <div className="absolute bottom-6 left-6 text-white">
                                <p className="text-sm font-semibold tracking-widest text-[#F58220]">
                                    ARYA INSULATION PVT. LTD.
                                </p>
                                <h3 className="text-2xl font-bold mt-2">
                                    Creating Spaces That Inspire
                                </h3>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-4">
                            {stats.map((stat, index) => (
                                <StatCard key={index} stat={stat} />
                            ))}
                        </div>
                    </div>

                    {/* Right Side */}
                    <div className="lg:col-span-2 flex flex-col gap-4">
                        {/* Mission & Vision */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* Mission */}
                            <div className="bg-[#FAFAF9] border border-[#E9E2D9] rounded-2xl md:p-6 p-3 flex flex-col justify-between hover:shadow-lg transition-all duration-300 group">
                                <div className="w-12 h-12 bg-white border border-[#E9E2D9] rounded-xl flex items-center justify-center">
                                    <Target
                                        size={25}
                                        className="text-[#F58220]"
                                    />
                                </div>

                                <div className="mt-3">
                                    <h3 className="text-2xl font-bold text-[#102A43] mb-3">
                                        Our Mission
                                    </h3>

                                    <p className="text-gray-600 text-sm leading-6">
                                        To provide innovative, durable and
                                        high-quality retail display racks that
                                        help businesses organize products,
                                        optimize spaces.
                                    </p>
                                </div>
                            </div>

                            {/* Vision */}
                            <div className="bg-[#FAFAF9] border border-[#E9E2D9] rounded-2xl md:p-6 p-3 flex flex-col justify-between hover:shadow-lg transition-all duration-300 group">
                                <div className="w-12 h-12 bg-white border border-[#E9E2D9] rounded-xl flex items-center justify-center">
                                    <Eye
                                        size={25}
                                        className="text-[#F58220]"
                                    />
                                </div>

                                <div className="mt-3">
                                    <h3 className="text-2xl font-bold text-[#102A43] mb-3">
                                        Our Vision
                                    </h3>

                                    <p className="text-gray-600 text-sm leading-6">
                                        To become a trusted leader in retail
                                        display solutions by delivering
                                        innovative designs, superior quality
                                        and customer-focused services.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Customer Support */}
                        <div className="relative flex-1 min-h-[220px] bg-[#F58220] rounded-2xl overflow-hidden p-6 flex items-center justify-between gap-4 group">

                            <div className="relative z-10 max-w-[60%]">
                                <div className="flex items-center gap-2 text-[#102A43] mb-8">
                                    <Headset size={17} />
                                    <span className="text-xs font-bold uppercase tracking-wider">
                                        Premium Support
                                    </span>
                                </div>

                                <h3 className="text-3xl md:text-5xl font-extrabold text-[#102A43]">
                                    24/7
                                </h3>

                                <p className="text-[#102A43] font-semibold mt-2 text-sm md:text-base">
                                    We're Always Here To Help You!
                                </p>

                                <a
                                    href="/contact-us"
                                    className="inline-flex items-center gap-2 mt-5 text-sm font-bold text-white! bg-[#102A43] px-5 py-3 rounded-full hover:bg-white hover:text-[#102A43]! transition-all duration-300"
                                >
                                    Contact Us
                                    <ArrowUpRight size={16} />
                                </a>
                            </div>

                            <div className="relative w-[50%] h-[170px] md:h-[250px] rounded-xl overflow-hidden">
                                <Image
                                    src="/why3.webp"
                                    alt="Arya Insulation Customer Support"
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}