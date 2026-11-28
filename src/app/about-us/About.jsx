
import AboutCards from "@/components/about/AboutCards";
import WhoWeAre from "@/components/about/WhoWeAre";
import ContactFormSection from "@/components/home/Contact";
import HowWeWork from "@/components/home/HowWeWork";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import React from "react";

export default function About() {
    return (
        <main>
            <section className="relative flex min-h-[400px] items-center justify-center overflow-hidden bg-[#102A43]">

                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center animate-hero-zoom-in-out"
                    style={{
                        backgroundImage: "url('/categories/1.webp')",
                    }}
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-[#102A43]/50" />

                {/* Center Content */}
                <div className="relative z-10 px-5 text-center">
                    {/* Breadcrumb */}
                    <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-3 text-sm">

                        <a
                            href="/"
                            className="font-medium text-white/90! transition hover:text-[#F58220]!"
                        >
                            Home
                        </a>

                        <span className="text-[#F58220]">/</span>

                        <span className="font-semibold text-[#F58220]" aria-current="page">
                            About Us
                        </span>

                    </nav>

                    <h1 className="text-4xl mt-4 font-semibold tracking-tight text-white md:text-6xl lg:text-7xl">
                        About <span className="text-[#F58220]">Us</span>
                    </h1>
                </div>

            </section>

            <WhoWeAre />

            <AboutCards />

            <WhyChooseUs />

            <HowWeWork />
            
            <ContactFormSection />
        </main>
    );
}
