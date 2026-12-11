
"use client";

import React, { memo, useEffect, useRef } from "react";
import Image from "next/image";

import { User, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

/* ---------------------------------
   Gallery Images
--------------------------------- */

const galleryImages = [
    { src: "/categories/11.webp", alt: "Blue double-sided grocery rack displaying packaged food, grains, spices and household products", className: "left-[7%] top-[22%] h-[150px] w-[106px]" },
    { src: "/categories/12.webp", alt: "Retail shelving display for household goods, kitchenware, textiles and grocery products", className: "left-[18%] top-[13%] h-[110px] w-[106px]" },
    { src: "/categories/13.webp", alt: "Grocery wall rack displaying packaged food, beverages, toiletries and household products", className: "left-[29%] top-[22%] h-[190px] w-[106px]" },
    { src: "/categories/14.webp", alt: "Retail pharmacy shelving displaying medicines, first aid, healthcare and personal care products", className: "left-[42%] top-[7%] h-[235px] w-[106px]" },
    { src: "/categories/15.webp", alt: "Fresh fruit and vegetable display rack with black produce baskets and green shelf edges", className: "left-[56%] top-[7%] h-[235px] w-[106px]" },
    { src: "/categories/16.webp", alt: "Multi-tier grocery display rack with biscuits, snacks, beverages and packaged food", className: "left-[69%] top-[22%] h-[190px] w-[106px]" },
    { src: "/categories/17.webp", alt: "Retail display cabinet with shelves for smartphones, headphones, smartwatches and electronics", className: "left-[80%] top-[13%] h-[110px] w-[106px]" },
    { src: "/categories/18.webp", alt: "Illuminated retail shelving displaying cosmetics, skincare and personal care products", className: "left-[91%] top-[22%] h-[150px] w-[106px]" },
    { src: "/categories/19.webp", alt: "Black retail display rack showcasing stationery, toys, gifts and decorative products", className: "left-[7%] top-[72%] h-[150px] w-[106px]" },
    { src: "/categories/20.webp", alt: "Retail wall rack displaying paint cans, hardware tools, electrical goods and supplies", className: "left-[18%] top-[63%] h-[110px] w-[106px]" },
    { src: "/categories/11.webp", alt: "Blue double-sided grocery rack displaying packaged food, grains, spices and household products", className: "left-[80%] top-[63%] h-[110px] w-[106px]" },
    { src: "/categories/13.webp", alt: "Grocery wall rack displaying packaged food, beverages, toiletries and household products", className: "left-[91%] top-[72%] h-[150px] w-[106px]" },
];

/* ---------------------------------
   Testimonials Data
--------------------------------- */

const testimonials = [
    {
        quote: "The grocery racks transformed our store completely. The quality, finish and space utilization are exactly what we needed.",
        name: "Rahul Sharma",
        role: "Supermarket Owner",
    },
    {
        quote: "Excellent rack quality and professional service. Their shelving solutions helped us organize our products much better.",
        name: "Amit Verma",
        role: "Retail Store Owner",
    },
    {
        quote: "From planning to installation, the entire process was smooth. The racks are sturdy, functional and look fantastic.",
        name: "Vikas Gupta",
        role: "Grocery Business Owner",
    },
    {
        quote: "Their customized display racks helped us utilize every corner of our retail store. Great design and excellent finishing.",
        name: "Sandeep Kumar",
        role: "Retail Business Owner",
    },
    {
        quote: "A reliable manufacturing team with excellent product quality. We are very happy with the shelving solutions provided.",
        name: "Manish Agarwal",
        role: "Departmental Store Owner",
    },
];

/* ---------------------------------
   Star Rating
--------------------------------- */

const StarRating = memo(function StarRating() {
    return (
        <div
            className="mb-4 flex gap-0.5 text-[#F58220]"
            aria-label="5 out of 5 stars"
        >
            {[1, 2, 3, 4, 5].map((star) => (
                <svg
                    key={star}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                    className="h-[15px] w-[15px]"
                >
                    <path d="M10 1.5l2.6 5.3 5.9.9-4.25 4.15 1 5.85L10 14.95l-5.25 2.75 1-5.85L1.5 7.7l5.9-.9L10 1.5z" />
                </svg>
            ))}
        </div>
    );
});

/* ---------------------------------
   Testimonial Card
--------------------------------- */

const TestimonialCard = memo(function TestimonialCard({ item }) {
    return (
        <div className="flex h-full min-h-[190px] flex-col rounded-2xl border border-gray-200 bg-[#FAFAF9] p-5">

            <StarRating />

            <p className="mb-5 text-[13px] leading-[1.8] text-[#64748B]">
                "{item.quote}"
            </p>

            <div className="mt-auto flex items-center gap-3">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#E2E8F0] text-[#102A43]">
                    <User size={20} aria-hidden="true" />
                </div>

                <div>
                    <h4 className="text-[13px] font-bold text-[#102A43]">
                        {item.name}
                    </h4>

                    <p className="mt-0.5 text-xs text-[#64748B]">
                        {item.role}
                    </p>
                </div>

            </div>
        </div>
    );
});

/* ---------------------------------
   Main Component
--------------------------------- */

export default function TestimonialsSection() {
    const sectionRef = useRef(null);
    const swiperRef = useRef(null);

    const prevRef = useRef(null);
    const nextRef = useRef(null);
    const paginationRef = useRef(null);
    const observerRef = useRef(null);

    /* Pause autoplay outside viewport */

    const handleSwiper = (swiper) => {
        swiperRef.current = swiper;

        if (!sectionRef.current || !("IntersectionObserver" in window)) {
            return;
        }

        observerRef.current?.disconnect();

        observerRef.current = new IntersectionObserver(
            ([entry]) => {
                if (!swiper || swiper.destroyed) return;

                if (entry.isIntersecting) {
                    swiper.autoplay.start();
                } else {
                    swiper.autoplay.stop();
                }
            },
            {
                rootMargin: "100px",
                threshold: 0,
            }
        );

        observerRef.current.observe(sectionRef.current);
    };

    /* Cleanup */

    useEffect(() => {
        return () => {
            observerRef.current?.disconnect();
            swiperRef.current = null;
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            className="bg-[#E9EDF2] px-3 py-5 sm:px-6 sm:py-8"
        >
            <div className="mx-auto max-w-[1500px] rounded-2xl bg-white px-5 pb-10 pt-12 sm:px-10 md:px-12 md:pb-14 md:pt-16 lg:px-20">

                {/* Image Collage + Heading */}

                <div className="relative mx-auto h-[120px] max-w-[1100px] md:h-[440px]">

                    {/* Desktop Image Collage */}

                    <div className="absolute inset-0 hidden md:block">

                        {galleryImages.map((image, index) => (
                            <div
                                key={image.src + index}
                                className={`absolute rounded-[18px] ${image.className}`}
                            >
                                <Image
                                    src={image.src}
                                    alt={image?.alt || "Supermarket shelving and grocery rack installation"}
                                    fill
                                    sizes="106px"
                                    quality={70}
                                    loading="lazy"
                                    className="object-cover transition-transform duration-700 hover:scale-110"
                                />
                            </div>
                        ))}

                    </div>

                    {/* Center Heading */}

                    <div className="absolute left-1/2 top-[64%] z-10 w-full -translate-x-1/2 -translate-y-1/2 px-2 text-center md:top-[78%]">

                        <span className="mb-4 inline-flex rounded-full border border-[#102A43]/25 px-5 py-2 text-xs font-medium text-[#102A43]">
                            Testimonials
                        </span>

                        <h2 className="text-2xl font-semibold leading-tight tracking-tight text-[#111111] sm:text-3xl md:text-[30px]">
                            Trusted by retailers and
                            <br />
                            <span className="text-[#9AA3AD]">
                                grocery businesses across India
                            </span>
                        </h2>

                    </div>

                </div>

                {/* Testimonials Slider */}

                <div className="relative mt-10">

                    <Swiper
                        modules={[Autoplay, Pagination, Navigation]}
                        onSwiper={handleSwiper}
                        onBeforeInit={(swiper) => {
                            if (
                                swiper.params.navigation &&
                                typeof swiper.params.navigation !== "boolean"
                            ) {
                                swiper.params.navigation.prevEl = prevRef.current;
                                swiper.params.navigation.nextEl = nextRef.current;
                            }

                            if (
                                swiper.params.pagination &&
                                typeof swiper.params.pagination !== "boolean"
                            ) {
                                swiper.params.pagination.el = paginationRef.current;
                            }
                        }}
                        spaceBetween={20}
                        slidesPerView={1}
                        loop={true}
                        speed={600}
                        watchOverflow={true}
                        autoplay={{
                            delay: 3500,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        pagination={{
                            clickable: true,
                            el: paginationRef.current,
                        }}
                        navigation={{
                            prevEl: prevRef.current,
                            nextEl: nextRef.current,
                        }}
                        breakpoints={{
                            640: {
                                slidesPerView: 2,
                                spaceBetween: 20,
                            },
                            1024: {
                                slidesPerView: 3,
                                spaceBetween: 24,
                            },
                        }}
                        className="!pb-5"
                    >
                        {testimonials.map((item) => (
                            <SwiperSlide
                                key={item.name}
                                className="!h-auto"
                            >
                                <TestimonialCard item={item} />
                            </SwiperSlide>
                        ))}

                    </Swiper>

                    {/* Slider Controls */}

                    <div className="flex items-center justify-between">

                        <div
                            ref={paginationRef}
                            className="testimonial-pagination flex items-center gap-2"
                        />

                        <div className="flex items-center gap-2">

                            <button
                                ref={prevRef}
                                type="button"
                                aria-label="Previous testimonial"
                                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#102A43]/20 text-[#102A43] transition hover:bg-[#102A43] hover:text-white"
                            >
                                <ChevronLeft size={18} />
                            </button>

                            <button
                                ref={nextRef}
                                type="button"
                                aria-label="Next testimonial"
                                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F58220] text-white transition hover:bg-[#102A43]"
                            >
                                <ChevronRight size={18} />
                            </button>

                        </div>

                    </div>

                </div>

            </div>

            {/* Pagination Styling */}

            <style jsx global>{`
                .testimonial-pagination .swiper-pagination-bullet {
                    width: 7px;
                    height: 7px;
                    background: #102a43;
                    opacity: 0.25;
                    transition: all 0.3s ease;
                }

                .testimonial-pagination .swiper-pagination-bullet-active {
                    width: 22px;
                    border-radius: 20px;
                    background: #f58220;
                    opacity: 1;
                }
            `}</style>

        </section>
    );
}
