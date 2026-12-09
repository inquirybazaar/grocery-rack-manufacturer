
"use client";

import React, { memo, useCallback, useState } from "react";
import {
    Plus,
    Minus,
    ArrowUpRight,
    MessageCircle,
    Headset,
} from "lucide-react";

import { handleWhatsappClick } from "@/libs/track";
import Popup from "../layouts/Popup";

/* ---------------------------------
   FAQ Data
--------------------------------- */

const faqs = [
    {
        question: "What types of grocery racks do you manufacture?",
        answer:
            "We manufacture a wide range of retail display solutions, including wall-mounted racks, double-sided gondola racks, supermarket shelving, end-cap displays and customized grocery racks.",
    },
    {
        question: "Can I get customized supermarket racks?",
        answer:
            "Yes. We offer customized rack solutions based on your store layout, dimensions, product categories, storage requirements and preferred colours.",
    },
    {
        question: "Do you provide racks for small grocery stores?",
        answer:
            "Yes. Our shelving solutions can be planned for small kirana stores, convenience stores, supermarkets and large retail outlets.",
    },
    {
        question: "What materials are used in your grocery racks?",
        answer:
            "Our racks are manufactured using suitable metal components and finishes designed for strength, durability and everyday retail use. Specifications can vary by model.",
    },
    {
        question: "Can I place bulk orders for supermarket racks?",
        answer:
            "Yes. We handle bulk requirements for supermarkets, retail chains, distributors and commercial projects. Contact our team to discuss your quantity and requirements.",
    },
    {
        question: "Do you help with store layout and rack selection?",
        answer:
            "Yes. Share your store dimensions and requirements with us. Our team can help you identify suitable rack types and configurations for your available space.",
    },
    {
        question: "How can I get a quotation for grocery racks?",
        answer:
            "You can contact us with your required rack type, quantity and store dimensions. Our team will help you with the next steps for a quotation.",
    },
];

const assistancePoints = [
    "Customized rack solutions",
    "Bulk order enquiries",
    "Expert product guidance",
];

/* ---------------------------------
   FAQ Item
--------------------------------- */

const FAQItem = memo(function FAQItem({
    faq,
    index,
    isOpen,
    onToggle,
}) {
    const buttonId = `faq-button-${index}`;
    const panelId = `faq-panel-${index}`;

    return (
        <div className="border-b border-[#E2E8F0]">

            <button
                id={buttonId}
                type="button"
                onClick={onToggle}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full items-center justify-between gap-5 py-6 text-left"
            >
                <div className="flex items-start gap-4">

                    <span className="mt-0.5 text-xs font-semibold text-[#F58220]">
                        {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3
                        className={`text-base font-semibold transition-colors md:text-lg ${
                            isOpen
                                ? "text-[#F58220]"
                                : "text-[#102A43]"
                        }`}
                    >
                        {faq.question}
                    </h3>

                </div>

                <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all ${
                        isOpen
                            ? "bg-[#F58220] text-white"
                            : "bg-[#E2E8F0] text-[#102A43]"
                    }`}
                >
                    {isOpen ? (
                        <Minus size={17} />
                    ) : (
                        <Plus size={17} />
                    )}
                </span>

            </button>

            <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                aria-hidden={!isOpen}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                    isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                }`}
            >
                <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6 pl-9 text-sm leading-7 text-[#64748B]">
                        {faq.answer}
                    </p>
                </div>
            </div>

        </div>
    );
});

/* ---------------------------------
   Assistance Card
--------------------------------- */

const AssistanceCard = memo(function AssistanceCard({ onQuote }) {
    return (
        <div className="sticky top-20 overflow-hidden rounded-[24px] bg-[#102A43] p-7 md:p-8">

            {/* Decorative Background */}

            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[35px] border-white/[0.04]" />

            <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#F58220]/10 blur-3xl" />

            <div className="relative z-10">

                <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F58220] text-[#102A43]">
                    <Headset size={24} />
                </div>

                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F58220]">
                    Need Assistance?
                </span>

                <h3 className="mt-4 text-3xl font-semibold leading-tight text-white">
                    Let's build your perfect store.
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/80">
                    Looking for quality grocery racks or customized
                    supermarket shelving? Our team is here to help.
                </p>

                <div className="my-7 h-px bg-white/15" />

                <div className="space-y-4">

                    {assistancePoints.map((item) => (
                        <div
                            key={item}
                            className="flex items-center gap-3"
                        >
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F58220]/20 text-xs text-[#F58220]">
                                ✓
                            </span>

                            <span className="text-sm text-white/80">
                                {item}
                            </span>
                        </div>
                    ))}

                </div>

                <button
                    type="button"
                    onClick={onQuote}
                    className="mt-9 flex w-full items-center justify-between rounded-xl bg-[#F58220] px-5 py-4 text-sm font-semibold text-[#102A43] transition-all duration-300 hover:bg-white"
                >
                    Get a Free Quote
                    <ArrowUpRight size={19} />
                </button>

                <a
                    href="https://wa.me/918587901795"
                    onClick={() => handleWhatsappClick({ source: "Website Navbar" })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-5 py-4 text-sm font-medium text-white! transition hover:bg-white/10"
                >
                    <MessageCircle size={17} />
                    Chat on WhatsApp
                </a>

                <p className="mt-6 text-center text-xs text-white/80">
                    Let's discuss your shelving requirements.
                </p>

            </div>
        </div>
    );
});

/* ---------------------------------
   Main FAQ Section
--------------------------------- */

export default function FAQSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    const handleToggle = useCallback((index) => {
        setActiveIndex((current) =>
            current === index ? -1 : index
        );
    }, []);

    const openPopup = useCallback(() => {
        setIsPopupOpen(true);
    }, []);

    const closePopup = useCallback(() => {
        setIsPopupOpen(false);
    }, []);

    return (
        <section className="bg-[#F8FAFC] px-5 py-10 md:px-10 md:py-16">

            <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 lg:grid-cols-10 lg:gap-14">

                {/* LEFT - FAQ */}

                <div className="lg:col-span-7">

                    <span className="mb-2 block text-xs font-bold uppercase tracking-[0.22em] text-[#F58220]">
                        Got Questions? We Have Answers
                    </span>

                    <h2 className="mb-10 text-3xl font-semibold leading-tight tracking-tight text-[#102A43] md:text-5xl">
                        Frequently Asked
                        <span className="text-[#F58220]">
                            {" "}Questions.
                        </span>
                    </h2>

                    {/* Accordion */}

                    <div className="border-t border-[#E2E8F0]">

                        {faqs.map((faq, index) => (
                            <FAQItem
                                key={faq.question}
                                faq={faq}
                                index={index}
                                isOpen={activeIndex === index}
                                onToggle={() => handleToggle(index)}
                            />
                        ))}

                    </div>

                </div>

                {/* RIGHT - ENQUIRY CARD */}

                <div className="lg:col-span-3">

                    <AssistanceCard onQuote={openPopup} />

                </div>

            </div>

            {/* Popup - Render Only When Open */}

            {isPopupOpen && (
                <Popup
                    isOpen={isPopupOpen}
                    onClose={closePopup}
                />
            )}

        </section>
    );
}
