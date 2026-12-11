
"use client";

import Image from "next/image";

const values = [
    {
        title: "Our Team",
        description:
            "Our professional and passionate team is the key to our success in India. Consisting of engineers, quality experts and sales & marketing professionals, our team works together to satisfy industry requirements while ensuring customer satisfaction. We regularly conduct training sessions, seminars and workshops to stay updated.",
        image: "/why1.webp",
        imageAlt: "Premium quality retail display rack manufacturing",
    },
    {
        title: "Our Mission",
        description:
            "At Arya Industry, our mission is to empower businesses with innovative, durable, and high-quality storage and display solutions that enhance efficiency and aesthetics. We strive to exceed customer expectations by delivering.",
        image: "/why2.webp",
        imageAlt: "Customized grocery and supermarket rack solutions",
    },
    {
        title: "Our Vision",
        description:
            "Our vision is to become a global leader in the storage and display industry, recognized for our commitment to quality, design innovation, and customer satisfaction. We aim to inspire progress across industries by providing cutting-edge solutions that blend functionality, durability, and style.",
        image: "/why3.webp",
        imageAlt: "Smart space utilization with retail display shelving",
    },
];

function TextCard({ title, description }) {
    return (
        <div className="flex min-h-[105px] flex-col items-center justify-center rounded-xl bg-[#f9f7f0] px-5 py-4 text-center md:min-h-[110px]">

            <h3 className="text-2xl font-medium tracking-tight text-[#102A43]">
                {title}
            </h3>

            <p className="mt-2 max-w-[320px] text-[11px] leading-[1.7] text-[#475569] md:text-sm">
                {description}
            </p>

            <div className="mt-3 h-[2px] w-8 bg-[#F58220]" />

        </div>
    );
}

function ImageCard({ image, alt, className = "" }) {
    return (
        <div className={`group relative min-h-[220px] overflow-hidden rounded-xl bg-[#E2E8F0] ${className}`}>

            <Image
                src={image}
                alt={alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
            />

        </div>
    );
}

export default function AboutValues() {
    return (
        <section className="bg-[#fff] border border-gray-200 px-5 py-10 md:px-10">

            <div className="mx-auto max-w-[1150px]">

                <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-3">

                    {/* LEFT - OUR TEAM */}
                    <div className="flex flex-col gap-3">

                        <ImageCard
                            image={values[0].image}
                            alt={values[0].imageAlt}
                            className="h-[240px] md:h-[280px]"
                        />

                        <TextCard
                            title={values[0].title}
                            description={values[0].description}
                        />

                    </div>

                    {/* CENTER - OUR MISSION */}
                    <div className="flex flex-col gap-3">

                        <TextCard
                            title={values[1].title}
                            description={values[1].description}
                        />

                        <ImageCard
                            image={values[1].image}
                            alt={values[1].imageAlt}
                            className="h-[280px] md:h-[340px]"
                        />

                    </div>

                    {/* RIGHT - OUR VISION */}
                    <div className="flex flex-col gap-3">

                        <ImageCard
                            image={values[2].image}
                            alt={values[2].imageAlt}
                            className="h-[240px] md:h-[280px]"
                        />

                        <TextCard
                            title={values[2].title}
                            description={values[2].description}
                        />

                    </div>

                </div>

            </div>

        </section>
    );
}
