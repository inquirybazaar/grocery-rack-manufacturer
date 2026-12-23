"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, SlidersHorizontal, X } from "lucide-react";


const rackTypes = [
    {
        title: "Grocery Wall Racks",
        heading: "Grocery Wall Racks",
        image: "/categories/13.webp",
        imageAlt: "Grocery wall rack displaying packaged food, beverages, toiletries and household products",
        blocks: [
            { p: "Grocery wall racks are an important shelving option for retailers who want to utilise the perimeter walls of their stores. These racks are suitable for displaying packaged food products, household essentials, groceries, personal care products, snacks and other frequently purchased items." },
            { p: "Wall-mounted or wall-side shelving arrangements help retailers use available vertical space without occupying the central shopping area. They can also be planned with different shelf configurations to accommodate products of varying dimensions." },
            { p: "These racks are particularly suitable for:" },
            {
                list: [
                    "Small and medium-sized grocery shops.",
                    "Kirana and provision stores.",
                    "Supermarket perimeter shelving.",
                    "General stores and convenience outlets.",
                    "Retailers looking to maximise wall space.",
                ],
            },
        ],
        explore: { before: "Explore our ", label: "Grocery Wall Racks", after: " for different shelving configurations.", href: "/grocery-wall-racks" },
    },
    {
        title: "Double-Sided Grocery Racks",
        heading: "Double-Sided Grocery Racks",
        image: "/categories/11.webp",
        imageAlt: "Blue double-sided grocery rack displaying packaged food, grains, spices and household products",
        blocks: [
            { p: "Double-sided grocery racks, commonly known as gondola racks, are widely used for creating organised supermarket aisles. They provide display space on both sides of a central unit, allowing retailers to arrange multiple product categories within the available floor area." },
            { p: "These supermarket display racks are particularly useful when a store needs a structured aisle layout. Retailers can organise packaged food, snacks, beverages, household essentials and other merchandise on separate shelves." },
            { p: "The main advantages include:" },
            {
                list: [
                    "Displaying products on two sides.",
                    "Creating organised shopping aisles.",
                    "Separating different merchandise categories.",
                    "Improving access to displayed products.",
                    "Using available retail floor space efficiently.",
                ],
            },
        ],
        explore: { before: "Explore our ", label: "Double Sided Grocery Racks", after: ".", href: "/double-sided-grocery-racks" },
    },
    {
        title: "Kirana Shop Grocery Racks",
        heading: "Kirana Shop Grocery Racks",
        image: "/categories/21.webp",
        imageAlt: "Kirana shop grocery racks arranged for everyday grocery products",
        blocks: [
            { p: "A well-organised kirana shop needs shelving that makes the most of every available corner. Unlike larger supermarkets, neighbourhood grocery stores often operate within limited floor areas, making product placement and storage planning particularly important." },
            { p: "Kirana shop racks help retailers arrange everyday grocery products, packaged food, biscuits, snacks, personal care items, household essentials and other merchandise in an organised manner." },
            { p: "Depending on the store dimensions, retailers can combine wall racks, compact display units, corner shelving and counters to create a practical layout." },
            { p: "Arya Insulation provides different kirana shelving configurations, including individual racks, complete rack sets, counter racks, corner racks, price-strip options and models with bins." },
            { p: "These solutions are suitable for:" },
            {
                list: [
                    "Neighbourhood kirana shops.",
                    "Small grocery retailers.",
                    "General stores.",
                    "Provision shops.",
                    "Compact convenience stores.",
                ],
            },
        ],
        explore: { before: "Explore our ", label: "Kirana Shop Grocery Racks", after: ".", href: "/kirana-shop-grocery-racks" },
    },
    {
        title: "General and Provision Store Grocery Racks",
        heading: "General and Provision Store Grocery Racks",
        image: "/categories/18.webp",
        imageAlt: "General and provision store shelving displaying household and personal care products",
        blocks: [
            { p: "General and provision stores sell a wide variety of products, including packaged groceries, food staples, household essentials, personal care items and everyday consumables." },
            { p: "Managing different product categories within one retail space requires a shelving system that supports organised product placement and convenient stock access." },
            { p: "General and provision store grocery racks can be configured using single-sided shelves, double-sided displays, corner units and specialised racks depending on the products being displayed." },
        ],
        explore: { before: "Explore our ", label: "General and Provision Store Grocery Racks", after: ".", href: "/general-provision-store-grocery-racks" },
    },
    {
        title: "Departmental Store and Mini Supermarket Racks",
        heading: "Departmental Store and Mini Supermarket Racks",
        image: "/categories/20.webp",
        imageAlt: "Departmental store and mini supermarket shelving with multiple product categories",
        blocks: [
            { p: "Departmental stores and mini supermarkets need a more structured shelving arrangement because they usually offer multiple product categories under one roof." },
            { p: "A suitable supermarket shelving layout should support clear product categorisation, convenient movement through aisles and efficient use of available display space." },
            { p: "Departmental store racks can be used for packaged groceries, food products, beverages, snacks, household supplies and personal care merchandise." },
            { p: "A combination of wall-mounted shelving and double-sided display racks can help retailers establish separate shopping sections. Additional display units can be used for selected product categories and promotional arrangements." },
            { p: "These grocery display solutions are suitable for:" },
            {
                list: [
                    "Mini supermarkets.",
                    "Departmental stores.",
                    "Modern grocery outlets.",
                    "Self-service retail stores.",
                    "Medium and large grocery stores.",
                ],
            },
        ],
        explore: { before: "Explore our ", label: "Departmental Store and Mini Supermarket Grocery Racks", after: ".", href: "/departmental-store-mini-supermarket-grocery-racks" },
    },
    {
        title: "Heavy-Duty Grocery Racks",
        heading: "Heavy-Duty Grocery Racks",
        image: "/categories/22.webp",
        imageAlt: "Heavy-duty grocery racks for bulk packaged products and larger containers",
        blocks: [
            { p: "Retailers handling heavier products require shelving designed around the weight and dimensions of the merchandise." },
            { p: "Heavy-duty grocery racks are used for displaying or storing bulk packaged products, larger containers, household supplies and other merchandise that requires a more robust shelving arrangement." },
            { p: "While selecting heavy-duty racks, retailers should consider the material specification, frame construction, shelf thickness, overall dimensions and load capacity." },
            { p: "It is important to confirm the rated load capacity of each shelf with the manufacturer before placing heavier stock. Load capacity should never be assumed from the rack's appearance alone." },
        ],
        explore: { before: "Explore our ", label: "Heavy Duty Grocery Racks", after: ".", href: "/heavy-duty-grocery-racks" },
    },
    {
        title: "Masala, Dry Fruit and Biscuit Display Racks",
        heading: "Masala, Dry Fruit and Biscuit Display Racks",
        image: "/categories/23.webp",
        imageAlt: "Masala, dry fruit and biscuit display racks for smaller packaged merchandise",
        blocks: [
            { p: "Smaller packaged merchandise often needs a dedicated display arrangement to keep products visible and properly organised." },
            { p: "Masala, dry fruit and biscuit grocery racks are useful for retailers who want to create separate sections for smaller products and packaged food items." },
            { p: "The shelving design can be selected according to product dimensions, packaging styles and the required display arrangement." },
            { p: "Retailers can consider:" },
            {
                list: [
                    "Compact multi-shelf displays.",
                    "Smaller product compartments.",
                    "Dedicated sections for packaged merchandise.",
                    "Hanging or hook-based product arrangements where suitable.",
                    "Display units that complement the main supermarket shelving.",
                ],
            },
        ],
        explore: { before: "Explore our ", label: "Masala, Dry Fruit and Biscuit Grocery Racks", after: ".", href: "/masala-dry-fruit-biscuit-grocery-racks" },
    },
    {
        title: "Fruit and Vegetable Grocery Racks",
        heading: "Fruit and Vegetable Grocery Racks",
        image: "/categories/15.webp",
        imageAlt: "Fresh fruit and vegetable display rack with black produce baskets and green shelf edges",
        blocks: [
            { p: "Fresh produce sections require a display arrangement that makes fruits and vegetables easy to view, select and replenish." },
            { p: "Fruit and vegetable grocery racks help retailers create a dedicated section for fresh produce while maintaining better separation from packaged food merchandise." },
            { p: "When selecting these displays, consider the size and shape of the products, ventilation requirements, cleaning access and the amount of stock that needs to be displayed." },
            { p: "A suitable layout can include separate sections for different produce categories, allowing customers to browse products conveniently." },
        ],
        explore: { before: "Explore our ", label: "Fruit and Vegetable Grocery Racks", after: ".", href: "/fruit-vegetable-grocery-racks" },
    },
    {
        title: "Hanging Display Stands and Grocery Display Units",
        heading: "Hanging Display Stands and Grocery Display Units",
        image: "/categories/24.webp",
        imageAlt: "Hanging display stand for packaged grocery products",
        blocks: [
            { p: "Some merchandise is easier to display using hooks, hanging arrangements or dedicated stands instead of conventional flat shelves." },
            { p: "Hanging display stands help retailers arrange selected packaged products and smaller merchandise in a visible and accessible manner." },
            { p: "They can be used alongside conventional grocery shelving to introduce additional display options without redesigning the entire store." },
            { p: "The final design should match the packaging dimensions, product weight and available installation space." },
        ],
        explore: { before: "Explore our ", label: "Hanging and Display Stand Grocery Racks", after: ".", href: "/hanging-display-stand-grocery-racks" },
    },
    {
        title: "Grocery Counters, Corner Racks and Storage Racks",
        heading: "Grocery Counters, Corner Racks and Storage Racks",
        image: "/categories/25.webp",
        imageAlt: "Grocery counter, corner rack and storage rack for retail stores",
        blocks: [
            { p: "An efficient retail store needs more than just product display shelving. Counters, corner units and storage racks also contribute to the overall arrangement of the shop." },
            { p: "Grocery counters can support billing and customer transactions, while corner racks make use of areas that may otherwise remain underutilised." },
            { p: "Storage racks provide additional space for merchandise that needs to remain accessible for stock replenishment." },
            { p: "These fixtures help retailers create a more complete retail setup by combining customer-facing product displays with functional storage and counter arrangements." },
        ],
        explore: { before: "Explore our ", label: "Grocery Counter, Corner and Storage Racks", after: ".", href: "/grocery-counter-corner-storage-racks" },
    },
];

const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/* ------------------------------------------------------------------ */
/*  Intro section: auto-bolding paragraphs + blob image                */
/* ------------------------------------------------------------------ */

const INTRO_PARAGRAPHS = [
    "Every retail business has different shelving requirements. A small kirana shop needs an efficient arrangement that makes use of its limited floor area, whereas a supermarket requires properly planned aisles, multiple product sections and accessible display units.",
    "A suitable shelving arrangement helps retailers make better use of vertical and horizontal space while keeping products organised and accessible. It also creates a consistent appearance throughout the store, making it easier for customers to locate everyday essentials.",
];

const HERO_IMAGES = [
    { src: "/categories/13.webp", alt: "Grocery wall rack displaying packaged food and household products" },
    { src: "/categories/11.webp", alt: "Double-sided grocery rack for supermarket aisles" },
    { src: "/categories/21.webp", alt: "Kirana shop grocery racks" },
];

const SWEEP_STEP_MS = 140; // delay between each word turning bold (higher = slower)

// Words get a global index so the sweep flows from paragraph 1 into paragraph 2
let _wordIdx = 0;
const INTRO_WORDS = INTRO_PARAGRAPHS.map((p) => p.split(" ").map((w) => ({ w, i: _wordIdx++ })));
const INTRO_TOTAL = _wordIdx;

function SweepWord({ word, bold }) {
    return (
        // An invisible bold copy reserves the bold width -> no layout shift
        <span className="inline-grid align-baseline">
            <span aria-hidden="true" className="invisible col-start-1 row-start-1 font-bold">
                {word}
            </span>
            <span
                className={`col-start-1 row-start-1 transition-[font-weight,color] duration-[900ms] ease-out ${
                    bold ? "font-bold text-[#102A43]" : "font-normal text-[#64748B]"
                }`}
            >
                {word}
            </span>
        </span>
    );
}

function SweepParagraphs() {
    const ref = useRef(null);
    const [started, setStarted] = useState(false);
    const [pos, setPos] = useState(-1); // index of the last bold word

    // Start once, the first time the text scrolls into view
    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setPos(INTRO_TOTAL); // skip the animation, show final state
            return;
        }

        const io = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting) {
                    setStarted(true);
                    io.disconnect(); // never triggers again
                }
            },
            { threshold: 0.3 }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    // Bold words one by one, then stop for good
    useEffect(() => {
        if (!started) return;
        const id = setInterval(() => {
            setPos((p) => {
                if (p >= INTRO_TOTAL - 1) {
                    clearInterval(id);
                    return INTRO_TOTAL;
                }
                return p + 1;
            });
        }, SWEEP_STEP_MS);
        return () => clearInterval(id);
    }, [started]);

    return (
        <div ref={ref} className="mt-5 space-y-4 text-sm leading-7 sm:text-base lg:text-[17px]">
            {INTRO_WORDS.map((para, pi) => (
                <p key={pi}>
                    {para.map(({ w, i }, k) => {
                        const bold = i <= pos; // once bold, it stays bold
                        return (
                            <span key={i}>
                                <SweepWord word={w} bold={bold} />
                                {k < para.length - 1 ? " " : ""}
                            </span>
                        );
                    })}
                </p>
            ))}
        </div>
    );
}

function BlobImage() {
    const [active, setActive] = useState(0);

    useEffect(() => {
        const id = setInterval(() => setActive((a) => (a + 1) % HERO_IMAGES.length), 4200);
        return () => clearInterval(id);
    }, []);

    return (
        <div className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[420px] lg:max-w-[460px]">
            <style>{`
                @keyframes blobMorph {
                    0%,100% { border-radius: 58% 42% 63% 37% / 45% 55% 45% 55%; }
                    25%     { border-radius: 40% 60% 45% 55% / 58% 38% 62% 42%; }
                    50%     { border-radius: 63% 37% 38% 62% / 40% 62% 38% 60%; }
                    75%     { border-radius: 45% 55% 60% 40% / 62% 45% 55% 38%; }
                }
                @keyframes floatY {
                    0%,100% { transform: translateY(0); }
                    50%     { transform: translateY(-10px); }
                }
                @keyframes spinSlow { to { transform: rotate(360deg); } }
                .blob-a { animation: blobMorph 12s ease-in-out infinite; }
                .blob-b { animation: blobMorph 12s ease-in-out infinite reverse; }
                .float-a { animation: floatY 5s ease-in-out infinite; }
                .float-b { animation: floatY 6s ease-in-out infinite 1s; }
                .spin-slow { animation: spinSlow 30s linear infinite; }
                @media (prefers-reduced-motion: reduce) {
                    .blob-a,.blob-b,.float-a,.float-b,.spin-slow { animation: none; }
                }
            `}</style>

            {/* dotted pattern */}
            <div
                aria-hidden="true"
                className="absolute -left-6 top-10 h-28 w-28 opacity-60"
                style={{
                    backgroundImage: "radial-gradient(#F58220 1.6px, transparent 1.6px)",
                    backgroundSize: "14px 14px",
                }}
            />

            {/* soft orange blob behind */}
            <div className="blob-b absolute inset-0 translate-x-4 translate-y-4 rotate-6 bg-[#F58220]/25" />

            {/* dashed rotating outline */}
            <div className="spin-slow absolute -inset-3">
                <div className="blob-a h-full w-full border-2 border-dashed border-[#F58220]/60" />
            </div>

            {/* main image blob */}
            <div className="blob-a absolute inset-0 overflow-hidden bg-[#E2E7ED] shadow-2xl ring-8 ring-white">
                {HERO_IMAGES.map((img, i) => (
                    <img
                        key={img.src}
                        src={img.src}
                        alt={img.alt}
                        className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1400ms] ease-out ${
                            i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"
                        }`}
                    />
                ))}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#102A43]/30 via-transparent to-transparent" />
            </div>

            {/* floating stat card */}
            <div className="float-a absolute -bottom-3 -left-2 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3 shadow-xl sm:-left-8">
                <p className="text-2xl font-extrabold leading-none text-[#102A43]">
                    {rackTypes.length}<span className="text-[#F58220]">+</span>
                </p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">Rack types</p>
            </div>

            {/* floating pill */}
            <div className="float-b absolute -right-1 top-6 flex items-center gap-2 rounded-full bg-[#102A43] px-4 py-2 text-xs font-bold text-white shadow-xl sm:-right-6">
                <span className="h-2 w-2 rounded-full bg-[#F58220]" />
                Every store size
            </div>

            {/* small accent circle */}
            <div className="float-a absolute -right-2 bottom-16 h-8 w-8 rounded-full bg-[#F58220] shadow-lg sm:-right-5" />

            {/* image indicator dots */}
            <div className="absolute -bottom-8 left-1/2 flex -translate-x-1/2 gap-1.5">
                {HERO_IMAGES.map((_, i) => (
                    <span
                        key={i}
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                            i === active ? "w-6 bg-[#F58220]" : "w-1.5 bg-[#102A43]/25"
                        }`}
                    />
                ))}
            </div>
        </div>
    );
}

/* ------------------------------------------------------------------ */

export default function RackTypes() {
    const [filterOpen, setFilterOpen] = useState(false);
    const [activeId, setActiveId] = useState(null);

    // Lock body scroll while the sheet is open + close on Escape
    useEffect(() => {
        if (!filterOpen) return;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const onKey = (e) => e.key === "Escape" && setFilterOpen(false);
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener("keydown", onKey);
        };
    }, [filterOpen]);

    const handleSelect = (id) => {
        setActiveId(id);
        setFilterOpen(false);
        // wait for the scroll lock to release, then jump
        setTimeout(() => {
            document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
    };

    const activeTitle = activeId
        ? rackTypes.find((r) => slugify(r.title) === activeId)?.title
        : null;

    return (
        <section id="rack-types" className="relative w-full overflow-x-clip bg-[#F3F5F7] py-12 sm:py-16 lg:py-20">
            <div className="pointer-events-none absolute -right-40 top-20 h-[420px] w-[420px] rounded-full bg-[#F58220]/10 blur-[120px]" />

            <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

                {/* Heading + blob image */}
                <div className="mb-10 grid grid-cols-1 items-center gap-12 lg:mb-12 lg:grid-cols-12 lg:gap-8">
                    {/* Left: heading + auto-bolding paragraphs */}
                    <div className="lg:col-span-7">
                        <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#102A43] sm:text-4xl lg:text-[46px]">
                            Grocery Racks and{" "}
                            <span className="text-[#F58220]">Supermarket Shelving Solutions</span>{" "}
                            for Every Store
                        </h2>

                        <SweepParagraphs />
                    </div>

                    {/* Right: morphing blob image */}
                    <div className="px-4 pb-8 lg:col-span-5 lg:px-0 lg:pb-0">
                        <BlobImage />
                    </div>
                </div>

                {/* Desktop / tablet: quick jump chips */}
                <div className="mb-12 hidden flex-wrap gap-2 md:flex">
                    {rackTypes.map((rack, index) => (
                        <a
                            key={rack.title}
                            href={`#${slugify(rack.title)}`}
                            className="group inline-flex items-center gap-2 rounded-full border border-[#DCE2EA] bg-white py-1.5 pl-1.5 pr-4 text-xs font-semibold text-[#102A43] transition-all duration-300 hover:border-[#F58220] hover:bg-[#102A43] hover:text-white! sm:text-sm"
                        >
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F58220] text-[11px] font-extrabold text-[#102A43]">
                                {index + 1}
                            </span>
                            {rack.title}
                        </a>
                    ))}
                </div>

                {/* Mobile: filter button */}
                <div className="mb-10 md:hidden">
                    <button
                        type="button"
                        onClick={() => setFilterOpen(true)}
                        aria-haspopup="dialog"
                        aria-expanded={filterOpen}
                        className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[#DCE2EA] bg-white px-4 py-3.5 text-left shadow-sm active:scale-[0.99]"
                    >
                        <span className="flex min-w-0 items-center gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F58220] text-[#102A43]">
                                <SlidersHorizontal size={18} />
                            </span>
                            <span className="flex min-w-0 flex-col">
                                <span className="text-sm font-extrabold text-[#102A43]">Filter by rack type</span>
                                <span className="truncate text-xs text-[#64748B]">
                                    {activeTitle ?? `${rackTypes.length} categories`}
                                </span>
                            </span>
                        </span>
                        <ArrowRight size={18} className="shrink-0 -rotate-90 text-[#102A43]" />
                    </button>
                </div>

                {/* Mobile: bottom sheet */}
                <div
                    className={`fixed inset-0 z-[100] md:hidden ${filterOpen ? "" : "pointer-events-none"}`}
                    aria-hidden={!filterOpen}
                >
                    {/* Backdrop */}
                    <div
                        onClick={() => setFilterOpen(false)}
                        className={`absolute inset-0 bg-[#102A43]/60 backdrop-blur-sm transition-opacity duration-300 ${filterOpen ? "opacity-100" : "opacity-0"}`}
                    />

                    {/* Sheet */}
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label="Filter by rack type"
                        className={`absolute inset-x-0 bottom-0 flex max-h-[80vh] flex-col rounded-t-3xl bg-white shadow-2xl transition-transform duration-300 ease-out ${filterOpen ? "translate-y-0" : "translate-y-full"}`}
                    >
                        {/* Grab handle */}
                        <div className="mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-[#DCE2EA]" />

                        {/* Header */}
                        <div className="flex shrink-0 items-center justify-between px-5 pb-3 pt-4">
                            <h3 className="text-lg font-extrabold text-[#102A43]">Select rack type</h3>
                            <button
                                type="button"
                                onClick={() => setFilterOpen(false)}
                                aria-label="Close filter"
                                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3F5F7] text-[#102A43]"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Options */}
                        <ul className="flex-1 space-y-2 overflow-y-auto overscroll-contain px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
                            {rackTypes.map((rack, index) => {
                                const id = slugify(rack.title);
                                const active = activeId === id;
                                return (
                                    <li key={rack.title}>
                                        <button
                                            type="button"
                                            onClick={() => handleSelect(id)}
                                            className={`flex w-full items-center gap-3 rounded-2xl border px-3.5 py-3 text-left transition-colors ${
                                                active
                                                    ? "border-[#F58220] bg-[#FFF7EE]"
                                                    : "border-[#E2E8F0] bg-white active:bg-[#F3F5F7]"
                                            }`}
                                        >
                                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F58220] text-xs font-extrabold text-[#102A43]">
                                                {index + 1}
                                            </span>
                                            <span className="flex-1 text-sm font-semibold leading-snug text-[#102A43]">
                                                {rack.title}
                                            </span>
                                            {active && <Check size={18} strokeWidth={3} className="shrink-0 text-[#F58220]" />}
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>

                {/* Rack types */}
                <div className="space-y-12 lg:space-y-16">
                    {rackTypes.map((rack, index) => {
                        const reversed = index % 2 === 1;

                        return (
                            <article
                                id={slugify(rack.title)}
                                key={rack.title}
                                className="group relative scroll-mt-28 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-0"
                            >
                                {/* Image */}
                                <div className={`relative z-10 lg:col-span-5 ${reversed ? "lg:order-2 lg:-ml-10" : "lg:-mr-10"}`}>
                                    <div className="relative h-[420px] overflow-hidden rounded-3xl bg-[#E2E7ED] shadow-2xl sm:h-[380px] lg:sticky lg:top-28 lg:h-[80%]">
                                        {/* Blurred backdrop: fills any space around the full image */}
                                        <img
                                            src={rack.image}
                                            alt=""
                                            aria-hidden="true"
                                            loading="lazy"
                                            className="absolute inset-0 block h-full w-full max-w-none scale-110 object-cover object-center opacity-70 blur-2xl"
                                        />

                                        {/* Full image, never cropped */}
                                        <img
                                            src={rack.image}
                                            alt={rack.imageAlt}
                                            loading="lazy"
                                            className="absolute inset-0 block h-full w-full max-w-none object-contain object-center transition-transform duration-700 group-hover:scale-[1.03]"
                                        />

                                        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#102A43]/85 to-transparent" />

                                        <span className="absolute left-4 top-4 rounded-full bg-[#F58220] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#102A43]">
                                            {String(index + 1).padStart(2, "0")} / {rackTypes.length}
                                        </span>

                                        <p className="absolute bottom-5 left-5 right-5 text-xl font-extrabold leading-snug text-white sm:text-2xl">
                                            {rack.title}
                                        </p>
                                    </div>
                                </div>

                                {/* Content */}
                                <div
                                    className={`relative overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition-shadow duration-500 group-hover:shadow-xl sm:p-8 lg:col-span-7 lg:my-8 lg:py-10 ${reversed ? "lg:order-1 lg:pr-20" : "lg:pl-20"}`}
                                >
                                    {/* Watermark number */}
                                    <span className="pointer-events-none absolute -top-4 right-4 select-none text-[120px] font-extrabold leading-none text-[#102A43]/[0.05] sm:text-[160px]">
                                        {index + 1}
                                    </span>

                                    <div className="relative">
                                        <h3 className="text-2xl font-extrabold leading-snug text-[#102A43] sm:text-[30px]">
                                            {index + 1}. {rack.heading}
                                        </h3>
                                        <div className="mt-3 h-1 w-16 rounded-full bg-[#F58220]" />

                                        <div className="mt-5 space-y-4 text-sm leading-7 text-[#475569] sm:text-base">
                                            {rack.blocks.map((block, i) => {
                                                if (block.list) return null;

                                                const next = rack.blocks[i + 1];
                                                // A paragraph that introduces a list becomes the list's heading
                                                if (next?.list) {
                                                    return (
                                                        <div
                                                            key={i}
                                                            className="rounded-2xl border border-[#F58220]/25 bg-[#FFF7EE] p-5"
                                                        >
                                                            <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.08em] text-[#B54720]">
                                                                {block.p}
                                                            </p>
                                                            <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                                                                {next.list.map((item) => (
                                                                    <li key={item} className="flex items-start gap-2.5 text-[#102A43]">
                                                                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F58220] text-[#102A43]">
                                                                            <Check size={13} strokeWidth={3} />
                                                                        </span>
                                                                        <span className="text-sm font-medium leading-6 sm:text-[15px]">{item}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    );
                                                }

                                                return (
                                                    <p
                                                        key={i}
                                                        className={i === 0 ? "text-base font-medium text-[#102A43] sm:text-[17px]" : ""}
                                                    >
                                                        {block.p}
                                                    </p>
                                                );
                                            })}
                                        </div>

                                        {/* CTA */}
                                        <Link
                                            href={rack.explore.href}
                                            className="mt-6 flex items-center justify-between gap-4 rounded-2xl bg-[#102A43] px-5 py-4 text-sm font-medium text-white! transition-all duration-300 hover:bg-[#0040a1] hover:text-white! sm:text-base"
                                        >
                                            <span>
                                                {rack.explore.before}
                                                <strong className="font-extrabold text-[#F58220] underline underline-offset-4">
                                                    {rack.explore.label}
                                                </strong>
                                                {rack.explore.after}
                                            </span>
                                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F58220] text-[#102A43]">
                                                <ArrowRight size={18} />
                                            </span>
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}