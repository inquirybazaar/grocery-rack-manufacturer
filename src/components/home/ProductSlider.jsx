
"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
} from "lucide-react";

import "swiper/css";

const products = [
    {
        id: 1,
        name: "Grocery Wall Rack for Shop",
        description:
            "Smart shelving solutions for organized grocery product displays.",
        image: "/products/3.webp",
        alt: "Black and white multi-tier grocery wall shelving rack for retail stores",
        href: "/grocery-wall-rack-for-shop",
    },
    {
        id: 2,
        name: "Double Sided Grocery Rack",
        description:
            "Versatile double-sided shelving designed for modern supermarkets.",
        image: "/products/2.webp",
        alt: "Dark grey double-sided supermarket gondola rack with green shelf edges",
        href: "/double-sided-grocery-rack",
    },
    {
        id: 3,
        name: "Kirana Shop Grocery Rack",
        description:
            "Space-saving wall shelving for efficient retail product presentation.",
        image: "/products/8.webp",
        href: "/kirana-shop-grocery-rack",
    },
    {
        id: 4,
        name: "Provision Store Double Sided Grocery Rack",
        description:
            "Strong metal shelving solutions for demanding storage requirements.",
        image: "/products/7.webp",
        alt: "Blue and white double-sided grocery gondola rack with multiple display shelves",
        href: "/provision-store-double-sided-grocery-rack",
    },
    {
        id: 5,
        name: "Departmental Store Grocery Rack",
        description:
            "Functional retail counters designed for smooth checkout experiences.",
        image: "/products/4.webp",
        href: "/departmental-store-grocery-rack",
    },
    {
        id: 6,
        name: "Heavy Duty Grocery Rack",
        description:
            "Modern wall shelving systems for organized retail environments.",
        image: "/products/13.webp",
        href: "/heavy-duty-grocery-rack",
    },
    {
        id: 7,
        name: "Masala Grocery Rack for Shop",
        description:
            "Practical display solutions for attractive product presentation.",
        image: "/products/9.webp",
        href: "/masala-grocery-rack-for-shop",
    },
    {
        id: 8,
        name: "Fruit and Vegetable Grocery Rack",
        description:
            "Durable metal storage systems for organized inventory management.",
        image: "/products/24.webp",
        href: "/fruit-and-vegetable-grocery-rack",
    },
    {
        id: 9,
        name: "Hanging Stand Grocery Rack",
        description:
            "Space-efficient shelving for high-capacity supermarket displays.",
        image: "/products/26.webp",
        href: "/hanging-stand-grocery-rack",
    },
    {
        id: 10,
        name: "Grocery Counter Rack",
        description:
            "Professional checkout solutions for modern grocery stores.",
        image: "/products/12.webp",
        href: "/grocery-counter-rack",
    },
];

export default function ProductSlider() {
    const [swiperInstance, setSwiperInstance] = useState(null);
    const animationFrameRef = useRef(null);

    // Optimized card positioning
    const updateCardPositions = useCallback((swiper) => {
        if (!swiper || swiper.destroyed) return;

        // Avoid multiple DOM updates in the same browser frame
        if (animationFrameRef.current !== null) {
            cancelAnimationFrame(animationFrameRef.current);
        }

        animationFrameRef.current = requestAnimationFrame(() => {
            if (!swiper || swiper.destroyed) return;

            swiper.slides.forEach((slide) => {
                const distance = Math.abs(slide.progress);
                const card = slide.querySelector(".arya-product-card");

                if (!card) return;

                let scale = 0.65;
                let opacity = 0.3;
                let zIndex = 1;
                let brightness = 0.88;

                if (distance < 0.5) {
                    scale = 1;
                    opacity = 1;
                    zIndex = 30;
                    brightness = 1;
                } else if (distance < 1.5) {
                    scale = 0.88;
                    opacity = 0.95;
                    zIndex = 20;
                    brightness = 0.98;
                } else if (distance < 2.5) {
                    scale = 0.76;
                    opacity = 0.75;
                    zIndex = 10;
                    brightness = 0.95;
                }

                slide.style.zIndex = zIndex;

                card.style.transform = `scale(${scale})`;
                card.style.opacity = opacity;
                card.style.filter = `brightness(${brightness})`;
            });

            animationFrameRef.current = null;
        });
    }, []);

    const handleSwiperInit = useCallback(
        (swiper) => {
            setSwiperInstance(swiper);
            updateCardPositions(swiper);
        },
        [updateCardPositions]
    );

    const handleSlideChange = useCallback(
        (swiper) => {
            updateCardPositions(swiper);
        },
        [updateCardPositions]
    );

    const handleSliderDestroy = useCallback(() => {
        if (animationFrameRef.current !== null) {
            cancelAnimationFrame(animationFrameRef.current);
            animationFrameRef.current = null;
        }
    }, []);

    return (
        <section className="relative overflow-hidden bg-[#F8FAFC] pt-10 md:pt-15">

            {/* Background Decoration */}
            <div className="pointer-events-none absolute -left-40 top-10 h-[400px] w-[400px] rounded-full bg-[#F58220]/[0.07] blur-[120px]" />

            <div className="pointer-events-none absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[#102A43]/[0.06] blur-[120px]" />

            {/* Heading */}
            <div className="relative z-10 mx-auto mb-8 max-w-[1440px] px-5 text-center">

                <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.25em] text-[#F58220]">
                    Explore Our Products
                </span>

                <h2 className="text-3xl font-semibold tracking-tight text-[#102A43] md:text-5xl">
                    Smart Racks for{" "}
                    <span className="text-[#F58220]">
                        Smarter Retail.
                    </span>
                </h2>

            </div>

            {/* Slider Viewport */}
            <div className="arya-slider-viewport relative z-10 mx-auto w-full max-w-[1400px] overflow-hidden px-0">

                <Swiper
                    modules={[Autoplay]}
                    onSwiper={handleSwiperInit}
                    onBeforeDestroy={handleSliderDestroy}
                    onProgress={updateCardPositions}
                    onSetTranslate={updateCardPositions}
                    onSlideChange={handleSlideChange}
                    centeredSlides
                    slidesPerView="auto"
                    spaceBetween={-80}
                    grabCursor
                    loop
                    loopAdditionalSlides={3}
                    speed={850}
                    watchSlidesProgress
                    autoplay={{
                        delay: 3200,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    className="arya-product-slider !overflow-visible"
                    breakpoints={{
                        0: {
                            spaceBetween: -25,
                        },
                        640: {
                            spaceBetween: -45,
                        },
                        1024: {
                            spaceBetween: -70,
                        },
                        1280: {
                            spaceBetween: -80,
                        },
                    }}
                >

                    {products.map((product, index) => (
                        <SwiperSlide
                            key={product.id}
                            className="!h-auto !w-[230px] sm:!w-[250px] md:!w-[280px]"
                        >

                            {/* Product Card */}
                            <div className="arya-product-card group flex h-[370px] flex-col overflow-hidden rounded-[22px] border border-[#E2E8F0] bg-white shadow-lg md:h-[420px]">

                                {/* Product Image */}
                                <div className="relative h-[210px] shrink-0 overflow-hidden bg-[#F1F5F9] md:h-[245px]">

                                    <Image
                                        src={product.image}
                                        alt={product?.alt || product.name}
                                        fill
                                        sizes="(max-width: 639px) 230px, (max-width: 767px) 250px, 280px"
                                        quality={75}
                                        loading={index < 3 ? "eager" : "lazy"}
                                        className="object-contain p-5 transition-transform duration-700 group-hover:scale-105"
                                    />

                                </div>

                                {/* Product Details */}
                                <div className="flex flex-1 flex-col justify-between p-4 md:p-5">

                                    <div>

                                        <h3 className="text-base font-semibold leading-tight text-[#102A43] md:text-lg">
                                            {product.name}
                                        </h3>

                                        <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#64748B]">
                                            {product.description}
                                        </p>

                                    </div>

                                    {/* View Product */}
                                    <Link
                                        href={product.href}
                                        className="group/btn mt-3 flex h-10 items-center justify-between rounded-lg bg-[#102A43] px-4 text-xs font-semibold text-white! transition-all duration-300 hover:bg-[#F58220] hover:text-[#102A43]"
                                    >
                                        View Product

                                        <ArrowUpRight
                                            size={17}
                                            className="transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1"
                                        />
                                    </Link>

                                </div>

                            </div>

                        </SwiperSlide>
                    ))}

                </Swiper>

            </div>

            {/* Navigation */}
            <div className="relative z-20 flex items-center justify-center gap-5 py-10">

                <button
                    type="button"
                    aria-label="Previous product"
                    onClick={() => swiperInstance?.slidePrev()}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-[#102A43]/20 bg-white text-[#102A43] shadow-sm transition-all duration-300 hover:border-[#F58220] hover:bg-[#F58220]"
                >
                    <ArrowLeft size={19} />
                </button>

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#64748B]">
                    Explore Products
                </span>

                <button
                    type="button"
                    aria-label="Next product"
                    onClick={() => swiperInstance?.slideNext()}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F58220] text-[#102A43] shadow-sm transition-all duration-300 hover:bg-[#102A43] hover:text-white"
                >
                    <ArrowRight size={19} />
                </button>

            </div>

        </section>
    );
}
