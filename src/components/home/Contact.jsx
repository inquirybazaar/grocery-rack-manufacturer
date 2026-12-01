
"use client";

import React, { useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import {
    FaFacebookF,
    FaInstagram,
    FaYoutube,
} from "react-icons/fa";
import axios from "axios";

export default function ContactFormSection() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        requirement: "",
    });

    const EMAIL = "aryaindustry36@gmail.com";
    const WHATSAPP = "https://wa.me/918587901795";
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (loading) return;

        setLoading(true);
        setStatus("Sending...");

        const { name, phone, email, requirement } = formData;

        try {
            const webisteUrl = window.location.hostname + window.location.pathname;
            const formPayload = {
                platform: webisteUrl,
                platformEmail: EMAIL,
                supplierToken: "6a29506d0dd27bd1398dd5f8",
                name,
                phone,
                email,
                place: "N/A",
                product: requirement,
                message: requirement,
            };

            const { data } = await axios.post("https://brandbnalo.com/api/form/add", formPayload);

            if (data?.success) {
                setStatus("Enquiry sent successfully!");
                const whatsappText = `Hello Arya Display!

Name: ${name}
Phone: ${phone}
Email: ${email}
Requirement: ${requirement}`;

                const waUrl = `${WHATSAPP}?text=${encodeURIComponent(whatsappText)}`;
                setFormData({
                    name: "",
                    phone: "",
                    email: "",
                    requirement: "",
                });

                setTimeout(() => { window.open(waUrl, "_blank"); }, 1000);
                setTimeout(() => { onClose(); setStatus(""); }, 3000);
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

    return (
        <section className="bg-[#F8FAFC] px-3 py-10 border border-gray-300 md:px-10">

            <div className="mx-auto max-w-[1440px]">

                <div className="relative overflow-hidden rounded-[24px] bg-[#102A43] px-6 py-10 md:px-12">

                    {/* Decorative Elements */}
                    <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full border-[45px] border-white/[0.04]" />
                    <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-[#F58220]/10 blur-[100px]" />

                    <div className="relative z-10">

                        {/* Heading */}
                        <div className="mb-10 text-center">

                            <span className="mb-1 inline-block text-[11px] font-bold uppercase tracking-[0.25em] text-[#F58220]">
                                Let's Work Together
                            </span>

                            <h2 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
                                Let's Build Your
                                <span className="text-[#F58220]"> Retail Space.</span>
                            </h2>

                            {/* <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/60">
                                Tell us about your requirements and our team
                                will help you find the right grocery shelving solutions.
                            </p> */}

                        </div>

                        {/* Form */}
                        <form
                            onSubmit={handleSubmit}
                            className="grid grid-cols-1 items-end gap-4 md:grid-cols-2 lg:grid-cols-5"
                        >

                            {/* Name */}
                            <div>
                                <label className="mb-2 block text-xs font-medium text-white/80">
                                    Your Name *
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    required
                                    className="h-[52px] w-full rounded-lg border border-white/15 bg-white/10 px-4 text-sm text-white outline-none placeholder:text-white/50 transition focus:border-[#F58220] focus:bg-white/15"
                                />
                            </div>

                            {/* Phone */}
                            <div>
                                <label className="mb-2 block text-xs font-medium text-white/80">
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
                                    required
                                    pattern="[0-9+\-\s()]{10,18}"
                                    title="Please enter a valid phone number"
                                    className="h-[52px] w-full rounded-lg border border-white/15 bg-white/10 px-4 text-sm text-white outline-none placeholder:text-white/50 transition focus:border-[#F58220] focus:bg-white/15"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="mb-2 block text-xs font-medium text-white/80">
                                    Email Address *
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    required
                                    className="h-[52px] w-full rounded-lg border border-white/15 bg-white/10 px-4 text-sm text-white outline-none placeholder:text-white/50 transition focus:border-[#F58220] focus:bg-white/15"
                                />
                            </div>

                            {/* Requirement */}
                            <div>
                                <label className="mb-2 block text-xs font-medium text-white/80">
                                    Your Requirement *
                                </label>

                                <select
                                    name="requirement"
                                    value={formData.requirement}
                                    onChange={handleChange}
                                    required
                                    className="h-[52px] w-full rounded-lg border border-white/15 bg-[#183B59] px-4 text-sm text-white outline-none transition focus:border-[#F58220]"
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

                            {/* Submit Button */}
                            <button
                                type="submit" disabled={loading}
                                className="group flex h-[52px] items-center justify-center gap-3 rounded-lg bg-[#F58220] px-5 text-sm font-bold text-white! hover:text-[#102A43]! transition-all duration-300 hover:bg-white"
                            >
                                {loading ? "Sending..." : "Send Enquiry"}
                                <ArrowUpRight
                                    size={18}
                                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </button>

                        </form>

                        {/* Bottom Note */}

                        {/* Bottom Note + Social Links */}
                        <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-2 sm:flex-row">

                            <div className="flex flex-wrap items-center justify-center gap-2 text-center text-xs text-white/45">
                                <Send size={13} className="text-[#F58220]" />
                                Get in touch with our team for customized rack solutions.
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

                            {/* Social Media Buttons */}
                            <div className="flex items-center gap-3">

                                <a
                                    href="https://www.facebook.com/profile.php?viewas=100000686899395&id=61571410907364"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Facebook"
                                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/70! transition-all duration-300 hover:border-[#F58220] hover:bg-[#F58220] hover:text-[#102A43]!"
                                >
                                    <FaFacebookF size={15} />
                                </a>

                                <a
                                    href="https://www.instagram.com/aryadisplay/?igsh=MTJlaDFhaGgxeXl4eQ%3D%3D#"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Instagram"
                                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/70! transition-all duration-300 hover:border-[#F58220] hover:bg-[#F58220] hover:text-[#102A43]!"
                                >
                                    <FaInstagram size={16} />
                                </a>

                                <a
                                    href="https://www.youtube.com/@aryaindustry1074"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="YouTube"
                                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/70! transition-all duration-300 hover:border-[#F58220] hover:bg-[#F58220] hover:text-[#102A43]!"
                                >
                                    <FaYoutube size={17} />
                                </a>

                            </div>

                        </div>
                    </div>

                </div>

            </div>

        </section>
    );
}
