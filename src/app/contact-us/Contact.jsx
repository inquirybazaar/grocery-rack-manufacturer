
"use client";

import axios from "axios";
import React, { useState } from "react";
import { handleCallClick, handleWhatsappClick } from "@/libs/track";
import {
    FaInstagram,
    FaFacebook,
    FaYoutube,
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaWhatsapp,
    FaClock,
    FaArrowRight,
    FaPaperPlane,
} from "react-icons/fa";

const WHATSAPP = "https://wa.me/918587901795";
const EMAIL = "aryaindustry36@gmail.com";
const PHONE = "+918587901795";

const socialLinks = [
    {
        name: "Instagram",
        href: "https://www.instagram.com/aryadisplay/?igsh=MTJlaDFhaGgxeXl4eQ%3D%3D#",
        icon: FaInstagram,
    },
    {
        name: "Facebook",
        href: "https://www.facebook.com/profile.php?viewas=100000686899395&id=61571410907364",
        icon: FaFacebook,
    },
    {
        name: "YouTube",
        href: "https://www.youtube.com/@aryaindustry1074",
        icon: FaYoutube,
    },
];

const contactInfo = [
    {
        icon: FaPhoneAlt,
        title: "Call Us",
        value: "+91 85879 01795",
        link: "tel:+918587901795",
        desc: "Talk directly with our team.",
    },
    {
        icon: FaEnvelope,
        title: "Email Us",
        value: EMAIL,
        link: `mailto:${EMAIL}`,
        desc: "Send us your requirements.",
    },
    {
        icon: FaWhatsapp,
        title: "WhatsApp",
        value: "Chat With Us",
        link: WHATSAPP,
        desc: "Get a quick response.",
    },
    {
        icon: FaMapMarkerAlt,
        title: "Our Location",
        value: "Delhi NCR, India",
        link: "https://www.google.com/maps/search/?api=1&query=Arya+Industry+Delhi",
        desc: "Visit our manufacturing unit.",
    },
];

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        requirement: "",
        place: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);

    const [status, setStatus] = useState({
        type: "",
        message: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (loading) return;

        setLoading(true);

        setStatus({
            type: "",
            message: "",
        });

        const { name, phone, email, requirement, place, message } = formData;

        // Open WhatsApp tab during the user interaction.


        try {
            const websiteUrl =
                window.location.hostname + window.location.pathname;

            const formPayload = {
                platform: websiteUrl,
                platformEmail: EMAIL,
                supplierToken: "6a29506d0dd27bd1398dd5f8",
                name,
                phone,
                email,
                place,
                product: requirement,
                message,
            };

            const { data } = await axios.post(
                "https://brandbnalo.com/api/form/add",
                formPayload
            );

            if (data?.success) {
                setStatus({
                    type: "success",
                    message: "Your enquiry has been submitted successfully!",
                });

                const whatsappText = `Hello Arya Display!

Name: ${name}
Phone: ${phone}
Email: ${email}
Place: ${place}
Requirement: ${requirement}
Message: ${message}`;

                const waUrl = `${WHATSAPP}?text=${encodeURIComponent(whatsappText)}`;
                const whatsappTab = window.open("about:blank", "_blank");
                // Redirect the already opened tab.
                if (whatsappTab && !whatsappTab.closed) {
                    handleWhatsappClick({ source: "Website Navbar" });
                    whatsappTab.location.href = waUrl;
                }

                // Reset form.
                setFormData({
                    name: "",
                    phone: "",
                    email: "",
                    requirement: "",
                    place: "",
                    message: "",
                });

            } else {
                if (whatsappTab && !whatsappTab.closed) {
                    whatsappTab.close();
                }

                setStatus({
                    type: "error",
                    message: data?.message || "Failed to submit enquiry. Please try again.",
                });
            }

        } catch (error) {
            console.error("Contact Form Error:", error);

            if (whatsappTab && !whatsappTab.closed) {
                whatsappTab.close();
            }

            setStatus({
                type: "error",
                message: "Something went wrong. Please try again later.",
            });

        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="bg-white">
            <section className="relative flex min-h-[400px] items-center justify-center overflow-hidden bg-[#102A43]">
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center animate-hero-zoom-in-out"
                    style={{
                        backgroundImage: "url('/categories/6.webp')",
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
                            Contact Us
                        </span>

                    </nav>

                    <h1 className="text-4xl mt-4 font-semibold tracking-tight text-white md:text-6xl lg:text-7xl">
                        Let's Build Something <span className="text-[#F58220]"> Great Together.</span>
                    </h1>
                </div>

            </section>

            {/* CONTACT INFORMATION */}
            <section className="py-10 md:py-15">
                <div className="container mx-auto px-5">
                    <div className="text-center mb-8">
                        <span className="text-[#F58220] font-bold uppercase tracking-widest text-sm">
                            Get In Touch
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mt-1">
                            We're Just A Message Away
                        </h2>

                        {/* <p className="text-gray-500 mt-4 max-w-xl mx-auto">
                            Have questions about our products or services?
                            Connect with our team through any of these channels.
                        </p> */}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {contactInfo.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <a
                                    href={item.link}
                                    onClick={item.title === "WhatsApp"
                                        ? () => handleWhatsappClick({ source: "Website Navbar" })
                                        : item.title === "Call Us"
                                            ? () => handleCallClick({ source: "Website Navbar" })
                                        : undefined}
                                    key={index}
                                    target={item.title === "WhatsApp" || item.title === "Our Location" ? "_blank" : undefined}
                                    rel="noopener noreferrer"
                                    className="group p-7 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-xl hover:border-[#F58220]/40 transition-all duration-300"
                                >
                                    <div className="w-14 h-14 rounded-xl bg-[#102A43] flex items-center justify-center text-[#F58220] text-xl group-hover:bg-[#F58220] group-hover:text-white transition-all">
                                        <Icon />
                                    </div>

                                    <h3 className="text-xl font-bold text-[#102A43] mt-6">
                                        {item.title}
                                    </h3>

                                    <p className="font-semibold text-[#F58220] mt-2 break-all">
                                        {item.value}
                                    </p>

                                    <p className="text-sm text-gray-500 mt-2">
                                        {item.desc}
                                    </p>
                                </a>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* FORM AND CONTACT DETAILS */}
            <section className="py-10 md:py-15 bg-[#F5F7FA]">
                <div className="container mx-auto px-4 lg:px-10">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                        {/* LEFT CONTENT */}
                        <div className="lg:sticky lg:top-25">

                            <span className="text-[#F58220] font-bold uppercase tracking-widest text-sm">
                                Contact Our Team
                            </span>

                            <h2 className="text-3xl md:text-5xl font-bold text-[#102A43] mt-4 leading-tight">
                                Let's Discuss Your
                                <span className="text-[#F58220]"> Requirements.</span>
                            </h2>

                            <p className="text-gray-600 leading-relaxed mt-6">
                                Whether you need supermarket display racks,
                                grocery shelving, pharmacy racks or a complete
                                retail store setup, our team can help you find
                                the right solution.
                            </p>

                            <div className="mt-10 space-y-6">

                                <div className="flex gap-4 items-start">
                                    <div className="w-12 h-12 shrink-0 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#F58220] text-xl">
                                        <FaClock />
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-[#102A43]">
                                            Business Enquiries
                                        </h4>
                                        <p className="text-gray-500 text-sm mt-1">
                                            Connect with our sales team for
                                            product details and quotations.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4 items-start">
                                    <div className="w-12 h-12 shrink-0 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#F58220] text-xl">
                                        <FaMapMarkerAlt />
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-[#102A43]">
                                            Serving Delhi NCR & Beyond
                                        </h4>
                                        <p className="text-gray-500 text-sm mt-1">
                                            Retail display and shelving solutions
                                            for businesses across India.
                                        </p>
                                    </div>
                                </div>

                            </div>

                            {/* SOCIAL LINKS */}
                            <div className="mt-12 pt-8 border-t border-gray-200">

                                <h4 className="font-bold text-[#102A43] mb-5">
                                    Follow Us On Social Media
                                </h4>

                                <div className="flex gap-3">

                                    {socialLinks.map((social, index) => {
                                        const Icon = social.icon;

                                        return (
                                            <a
                                                href={social.href}
                                                key={index}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={social.name}
                                                className="w-12 h-12 rounded-xl bg-[#102A43] text-white! flex items-center justify-center text-lg hover:bg-[#F58220] hover:-translate-y-1 transition-all"
                                            >
                                                <Icon />
                                            </a>
                                        );
                                    })}

                                </div>
                            </div>
                        </div>

                        {/* CONTACT FORM */}
                        <div id="contact-form" className="bg-white rounded-2xl shadow-xl p-6">
                            <div className="mb-8 text-center">
                                <span className="text-[#F58220] text-sm font-bold uppercase tracking-widest">
                                    Send An Enquiry
                                </span>

                                <h3 className="text-2xl md:text-3xl font-bold text-[#102A43]">
                                    Get In Touch With Us
                                </h3>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid sm:grid-cols-2 gap-5">

                                    <div>
                                        <label className="block text-sm font-semibold text-[#102A43] mb-2">
                                            Full Name *
                                        </label>

                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Enter your name"
                                            required
                                            className="w-full px-4 py-3.5 rounded-lg border border-gray-200 outline-none focus:border-[#F58220] focus:ring-2 focus:ring-[#F58220]/10 transition-all"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-[#102A43] mb-2">
                                            Phone Number *
                                        </label>

                                        <input
                                            type="tel"
                                            name="phone"
                                            minlength="10"
                                            maxlength="13"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="Enter phone number"
                                            pattern="[+]?[0-9\s()-]{10,16}"
                                            required
                                            className="w-full px-4 py-3.5 rounded-lg border border-gray-200 outline-none focus:border-[#F58220] focus:ring-2 focus:ring-[#F58220]/10 transition-all"
                                        />
                                    </div>

                                </div>

                                <div className="grid sm:grid-cols-2 gap-5">

                                    <div>
                                        <label className="block text-sm font-semibold text-[#102A43] mb-2">
                                            Email Address *
                                        </label>

                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="Enter email address"
                                            required
                                            className="w-full px-4 py-3.5 rounded-lg border border-gray-200 outline-none focus:border-[#F58220] focus:ring-2 focus:ring-[#F58220]/10 transition-all"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-[#102A43] mb-2">
                                            Place / Company Name
                                        </label>

                                        <input
                                            type="text"
                                            name="place"
                                            value={formData.place}
                                            onChange={handleChange}
                                            placeholder="Enter place or company name"
                                            className="w-full px-4 py-3.5 rounded-lg border border-gray-200 outline-none focus:border-[#F58220] focus:ring-2 focus:ring-[#F58220]/10 transition-all"
                                        />
                                    </div>

                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-[#102A43] mb-2">
                                        Enquiry Subject *
                                    </label>

                                    <select
                                        name="requirement"
                                        value={formData.requirement}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3.5 rounded-lg border border-gray-200 bg-white outline-none focus:border-[#F58220] transition-all"
                                    >
                                        <option value="">Select Product</option>
                                        <option value="Grocery Wall Racks">Grocery Wall Racks</option>
                                        <option value="Double Sided Grocery Racks">Double Sided Grocery Racks</option>
                                        <option value="Kirana Shop Grocery Racks">Kirana Shop Grocery Racks</option>
                                        <option value="General & Provision Store Grocery Racks">General & Provision Store Grocery Racks</option>
                                        <option value="Departmental Store & Mini Supermarket Grocery Racks">Departmental Store & Mini Supermarket Grocery Racks</option>
                                        <option value="Heavy Duty Grocery Racks">Heavy Duty Grocery Racks</option>
                                        <option value="Masala, Dry Fruit & Biscuit Grocery Racks">Masala, Dry Fruit & Biscuit Grocery Racks</option>
                                        <option value="Fruit & Vegetable Grocery Racks">Fruit & Vegetable Grocery Racks</option>
                                        <option value="Hanging & Display Stand Grocery Racks">Hanging & Display Stand Grocery Racks</option>
                                        <option value="Grocery Counter, Corner & Storage Racks">Grocery Counter, Corner & Storage Racks</option>
                                        <option value="Other">Other Requirements</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-[#102A43] mb-2">
                                        Your Message *
                                    </label>

                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows="4"
                                        placeholder="Tell us about your requirements..."
                                        required
                                        className="w-full px-4 py-3.5 rounded-lg border border-gray-200 outline-none resize-none focus:border-[#F58220] focus:ring-2 focus:ring-[#F58220]/10 transition-all"
                                    />
                                </div>

                                {status.message && (
                                    <div
                                        className={`p-4 rounded-lg text-sm font-medium ${status.type === "success"
                                            ? "bg-green-50 text-green-700 border border-green-200"
                                            : "bg-red-50 text-red-600 border border-red-200"
                                            }`}
                                    >
                                        {status.message}
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full flex items-center justify-center gap-3 bg-[#F58220] text-white py-4 rounded-lg font-bold hover:bg-[#102A43] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                    {loading ? (
                                        <>
                                            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            Submitting...
                                        </>
                                    ) : (
                                        <>
                                            Submit Your Enquiry
                                            <FaPaperPlane />
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* GOOGLE MAP */}
            <section className="py-8 md:py-12">
                <div className="container mx-auto px-5">
                    <div className="text-center mb-8">
                        <span className="text-[#F58220] font-bold uppercase tracking-widest text-sm">
                            Find Us
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mt-1">
                            Visit Our Location
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Find Arya Industry on Google Maps.
                        </p>
                    </div>

                    <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-100">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.293860225974!2d76.99580619999999!3d28.6209536!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa2953928d61f249f%3A0xf99ffb53d8242306!2sArya%20Industry%E2%80%93%20Supermarket%20Rack%2C%20Slotted%20Angle%20Rack%20and%20Shopping%20Trolley%20Manufacturer%20in%20Delhi%20NCR!5e0!3m2!1sen!2sin!4v1796016099853!5m2!1sen!2sin"
                            width="100%"
                            height="450"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="strict-origin-when-cross-origin"
                            title="Arya Industry Location"
                        />
                    </div>

                </div>
            </section>
        </main>
    );
}