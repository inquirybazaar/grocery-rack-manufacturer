
import Image from "next/image";
import Link from "next/link";

import {
    Target,
    Eye,
    Headset,
    Award,
    BriefcaseBusiness,
    ArrowUpRight,
} from "lucide-react";

import StatCard from "./StatCard";

const stats = [
    {
        id: "experience",
        label: "Years of Excellence",
        value: 15,
        suffix: "+",
        description: "Experience that defines quality.",
    },
    {
        id: "projects",
        label: "Projects Completed",
        value: 5000,
        suffix: "+",
        description: "Delivering excellence across India.",
    },
];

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

                    {/* Left Side */}
                    <div className="lg:col-span-2 flex flex-col gap-4">

                        {/* Company Image */}
                        <div className="relative h-[300px] md:h-[340px] rounded-2xl overflow-hidden group">

                            <Image
                                src="/2.webp"
                                alt="Arya Insulation Team"
                                fill
                                sizes="(max-width: 1023px) 100vw, 50vw"
                                quality={80}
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

                            {stats.map((stat) => {
                                const Icon =
                                    stat.id === "experience"
                                        ? Award
                                        : BriefcaseBusiness;

                                return (
                                    <StatCard
                                        key={stat.id}
                                        stat={stat}
                                    >
                                        <Icon
                                            size={29}
                                            strokeWidth={1.6}
                                            className="text-[#F58220]"
                                        />
                                    </StatCard>
                                );
                            })}

                        </div>
                    </div>

                    {/* Right Side */}
                    <div className="lg:col-span-2 flex flex-col gap-4">

                        {/* Mission & Vision */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            {/* Mission */}
                            <div className="bg-[#FAFAF9] border border-[#E9E2D9] rounded-2xl md:p-6 p-3 flex flex-col justify-between hover:shadow-lg transition-all duration-300">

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
                            <div className="bg-[#FAFAF9] border border-[#E9E2D9] rounded-2xl md:p-6 p-3 flex flex-col justify-between hover:shadow-lg transition-all duration-300">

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

                                <Link
                                    href="/contact-us"
                                    className="inline-flex items-center gap-2 mt-5 text-sm font-bold text-white! bg-[#102A43] px-5 py-3 rounded-full hover:bg-white hover:text-[#102A43]! transition-all duration-300"
                                >
                                    Contact Us
                                    <ArrowUpRight size={16} />
                                </Link>

                            </div>

                            <div className="relative w-[50%] h-[170px] md:h-[250px] rounded-xl overflow-hidden">

                                <Image
                                    src="/why3.webp"
                                    alt="Smart space utilization with retail display shelving"
                                    fill
                                    sizes="(max-width: 1023px) 50vw, 25vw"
                                    quality={75}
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
