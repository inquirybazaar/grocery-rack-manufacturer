
"use client";

import React, { useState } from "react";
import axios from "axios";
import Image from "next/image";
import { handleCallClick, handleWhatsappClick } from "@/libs/track";

import {
    FaInstagram,
    FaFacebook,
    FaYoutube,
    FaWhatsapp,
    FaEnvelope,
    FaPhoneAlt,
    FaMapMarkerAlt,
    FaTimes,
    FaArrowRight,
} from "react-icons/fa";

const socialLinks = [
    {
        name: "Instagram",
        href: "https://www.instagram.com/aryadisplay/?igsh=MTJlaDFhaGgxeXl4eQ%3D%3D#",
        icon: FaInstagram,
    },
    {
        name: "Facebook",
        href: "https://www.facebook.com/people/Arya-Industries/61571410907364/",
        icon: FaFacebook,
    },
    {
        name: "Youtube",
        href: "https://www.youtube.com/@aryaindustry1074",
        icon: FaYoutube,
    },
];

const WHATSAPP = "https://wa.me/918587901795";
const EMAIL = "aryaindustry36@gmail.com";
const PHONE = "+918587901795";

export default function Popup({ isOpen, onClose }) {
    const [form, setForm] = useState({
        name: "",
        phone: "",
        email: "",
        product: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (loading) return;

        setLoading(true);
        setStatus("Sending...");

        const { name, phone, email, product, message } = form;

        try {
            const webisteUrl =
                window.location.hostname + window.location.pathname;

            const formData = {
                platform: webisteUrl,
                platformEmail: EMAIL,
                supplierToken: "6a29506d0dd27bd1398dd5f8",
                name,
                phone,
                email,
                place: "N/A",
                product,
                message,
            };

            const { data } = await axios.post(
                "https://brandbnalo.com/api/form/add",
                formData
            );

            if (data?.success) {
                setStatus("Enquiry sent successfully!");

                const whatsappText = `Hi, I am ${name}.

Email: ${email}
Product: ${product}

Message: ${message}

Contact: ${phone}`;

                const waUrl = `${WHATSAPP}?text=${encodeURIComponent(
                    whatsappText
                )}`;

                setForm({
                    name: "",
                    phone: "",
                    email: "",
                    product: "",
                    message: "",
                });

                setTimeout(() => {
                    handleWhatsappClick({ source: "Website Navbar" });
                    window.open(waUrl, "_blank");
                }, 1000);

                setTimeout(() => {
                    onClose();
                    setStatus("");
                }, 3000);
            } else {
                setStatus("Failed to send. Please try again.");
            }
        } catch (error) {
            console.log(error);
            setStatus("Server error. Try again later.");
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm p-3 sm:p-5"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-5xl max-h-[95vh] overflow-y-auto bg-white rounded-2xl shadow-2xl grid grid-cols-1 md:grid-cols-2"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute right-3 top-3 z-20 w-9 h-9 flex items-center justify-center rounded-full bg-white text-gray-700 shadow-md hover:bg-red-500 hover:text-white transition"
                    aria-label="Close popup"
                >
                    <FaTimes />
                </button>

                {/* RIGHT SIDE - CONTACT DETAILS */}
                <div className="relative bg-[#102A43] text-white p-8 md:flex hidden flex-col justify-between overflow-hidden">

                    {/* Background Decoration */}
                    <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full border-[35px] border-white/5" />
                    <div className="absolute -left-20 bottom-0 w-64 h-64 rounded-full border-[35px] border-orange-500/10" />

                    <div className="relative z-10">

                        {/* Logo */}
                        <div className="bg-white rounded-xl p-4 inline-flex items-center justify-center mb-5">
                            <Image
                                src="/logo.webp"
                                alt="Arya Insulation Pvt Ltd company logo"
                                width={190}
                                height={75}
                                className="w-20 h-auto object-contain"
                            />
                        </div>

                        <h3 className="text-3xl font-bold leading-tight">
                            Let's Build Something
                            <span className="text-orange-400"> Great Together.</span>
                        </h3>

                        {/* Contact Details */}
                        <div className="space-y-6 mt-2">

                            <a
                                href={PHONE.startsWith("+") ? `tel:${PHONE}` : `tel:${PHONE}`}
                                onClick={() => handleCallClick({ source: "Website Navbar" })}
                                className="flex items-center gap-4 group"
                            >
                                <div className="w-12 h-12 shrink-0 rounded-lg bg-white/10 flex items-center justify-center text-orange-400 group-hover:bg-orange-500 group-hover:text-white transition">
                                    <FaPhoneAlt />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400">Call Us</p>
                                    <p className="font-semibold">{PHONE}</p>
                                </div>
                            </a>

                            <a
                                href={`mailto:${EMAIL}`}
                                className="flex items-center gap-4 group"
                            >
                                <div className="w-12 h-12 shrink-0 rounded-lg bg-white/10 flex items-center justify-center text-orange-400 group-hover:bg-orange-500 group-hover:text-white transition">
                                    <FaEnvelope />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs text-gray-400">Email Us</p>
                                    <p className="font-semibold break-all">{EMAIL}</p>
                                </div>
                            </a>

                            <a
                                href={WHATSAPP}
                                onClick={() => handleWhatsappClick({ source: "Website Navbar" })}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 group"
                            >
                                <div className="w-12 h-12 shrink-0 rounded-lg bg-white/10 flex items-center justify-center text-orange-400 group-hover:bg-green-500 group-hover:text-white transition">
                                    <FaWhatsapp />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400">WhatsApp</p>
                                    <p className="font-semibold">Chat With Us</p>
                                </div>
                            </a>

                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="relative z-10 mt-10 pt-6 border-t border-white/15">
                        <p className="text-sm font-semibold mb-4">
                            Follow Us On Social Media
                        </p>

                        <div className="flex items-center gap-3">
                            {socialLinks.map((social) => {
                                const Icon = social.icon;

                                return (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.name}
                                        title={social.name}
                                        className="w-11 h-11 rounded-lg bg-white/10 hover:bg-orange-500 flex items-center justify-center text-lg transition-all duration-300"
                                    >
                                        <Icon />
                                    </a>
                                );
                            })}
                        </div>

                        <p className="text-xs text-gray-400 mt-6">
                            © {new Date().getFullYear()} Arya Industries. All Rights Reserved.
                        </p>
                    </div>
                </div>

                {/* LEFT SIDE - FORM */}
                <div className="p-6 md:p-9">
                    <div className="md:mb-10 mb-4 text-center">
                        <span className="text-sm font-bold tracking-[3px] text-orange-500 uppercase">
                            Get In Touch
                        </span>

                        <h2 className="md:text-3xl text-2xl font-extrabold text-[#102A43] mt-2">
                            Let's Discuss Your
                            <span className="text-orange-500"> Project.</span>
                        </h2>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                Full Name *
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                required
                                className="w-full px-4 py-3 rounded-lg border border-gray-200 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                    Phone Number *
                                </label>
                                <input
                                    type="tel"
                                    name="phone"
                                    minlength="10"
                                    maxlength="13"
                                    value={form.phone}
                                    onChange={handleChange}
                                    placeholder="Phone number"
                                    pattern="[+]?[0-9\s-]{10,13}"
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 outline-none focus:border-orange-500 transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                    Email Address *
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="Your email"
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 outline-none focus:border-orange-500 transition"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                Interested Product *
                            </label>
                            <select
                                name="product"
                                value={form.product}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg border border-gray-200 outline-none focus:border-orange-500 transition bg-white text-gray-600"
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
                            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                Your Message
                            </label>
                            <textarea
                                name="message"
                                value={form.message}
                                onChange={handleChange}
                                placeholder="Tell us about your requirements..."
                                rows="3"
                                className="w-full px-4 py-3 rounded-lg border border-gray-200 outline-none focus:border-orange-500 transition resize-none"
                            />
                        </div>

                        {status && (
                            <p className={`text-sm font-semibold ${status.includes("successfully")
                                ? "text-green-600"
                                : status === "Sending..."
                                    ? "text-orange-500"
                                    : "text-red-500"
                                }`}>
                                {status}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-3 bg-[#102A43] hover:bg-orange-500 disabled:opacity-60 text-white font-bold py-4 rounded-lg transition-all duration-300 group"
                        >
                            {loading ? "Sending..." : "Submit Enquiry"}
                            {!loading && (
                                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
