
"use client";

import React, { useState, useCallback } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import axios from "axios";
import { handleWhatsappClick } from "@/libs/track";

const EMAIL = "aryaindustry36@gmail.com";
const WHATSAPP = "https://wa.me/918587901795";
const API_URL = "https://brandbnalo.com/api/form/add";

const INITIAL_FORM = {
  name: "",
  phone: "",
  email: "",
  requirement: "",
};

const INPUT_CLASS =
  "h-[52px] w-full rounded-lg border border-white/15 bg-white/10 px-4 text-sm text-white outline-none placeholder:text-white/50 transition focus:border-[#F58220] focus:bg-white/15";

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?viewas=100000686899395&id=61571410907364",
    Icon: FaFacebookF,
    size: 15,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/aryadisplay/?igsh=MTJlaDFhaGgxeXl4eQ%3D%3D#",
    Icon: FaInstagram,
    size: 16,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@aryaindustry1074",
    Icon: FaYoutube,
    size: 17,
  },
];

const PRODUCTS = [
  "Grocery Wall Racks",
  "Double Sided Grocery Racks",
  "Kirana Shop Grocery Racks",
  "General & Provision Store Grocery Racks",
  "Departmental Store & Mini Supermarket Grocery Racks",
  "Heavy Duty Grocery Racks",
  "Masala, Dry Fruit & Biscuit Grocery Racks",
  "Fruit & Vegetable Grocery Racks",
  "Hanging & Display Stand Grocery Racks",
  "Grocery Counter, Corner & Storage Racks",
  "Other",
];

export default function ContactFormSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setStatus("Sending...");

    const { name, phone, email, requirement } = formData;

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
        place: "N/A",
        product: requirement,
        message: requirement,
      };

      const { data } = await axios.post(API_URL, formPayload);

      if (!data?.success) {
        setStatus("Failed to send. Please try again.");
        return;
      }

      setStatus("Enquiry sent successfully!");

      const whatsappText = `Hello Arya Display!

Name: ${name}
Phone: ${phone}
Email: ${email}
Requirement: ${requirement}`;

      const waUrl = `${WHATSAPP}?text=${encodeURIComponent(
        whatsappText
      )}`;

      setFormData({ ...INITIAL_FORM });

      // Open WhatsApp after successful form submission.
      handleWhatsappClick({ source: "Website Navbar" });
      window.open(waUrl, "_blank", "noopener,noreferrer");

      // Clear success message.
      window.setTimeout(() => {
        setStatus("");
      }, 3000);
    } catch (error) {
      console.error("Contact form submission failed:", error);

      setStatus(
        error.response?.data?.message ||
          "Server error. Try again later."
      );
    } finally {
      setLoading(false);
    }
  }, [formData, loading]);

  return (
    <section className="border border-gray-300 bg-[#F8FAFC] px-3 py-10 md:px-10">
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
                  autoComplete="name"
                  required
                  className={INPUT_CLASS}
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
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  autoComplete="tel"
                  minLength={10}
                  maxLength={18}
                  pattern="[0-9+\-\s()]{10,18}"
                  title="Please enter a valid phone number"
                  required
                  className={INPUT_CLASS}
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
                  autoComplete="email"
                  required
                  className={INPUT_CLASS}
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

                  {PRODUCTS.map((product) => (
                    <option
                      key={product}
                      value={product === "Other" ? "Other Requirements" : product}
                    >
                      {product === "Other" ? "Other Requirements" : product}
                    </option>
                  ))}
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="group flex h-[52px] items-center justify-center gap-3 rounded-lg bg-[#F58220] px-5 text-sm font-bold text-white! transition-all duration-300 hover:bg-white hover:text-[#102A43]! disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Sending..." : "Send Enquiry"}

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>
            </form>

            {/* Bottom Note + Social Links */}
            <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-2 sm:flex-row">

              <div className="flex flex-wrap items-center justify-center gap-2 text-center text-xs text-white/45">
                <Send size={13} className="text-[#F58220]" />
                Get in touch with our team for customized rack solutions.
              </div>

              {status && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-sm font-semibold ${
                    status.includes("successfully")
                      ? "text-green-600"
                      : status === "Sending..."
                      ? "text-orange-500"
                      : "text-red-500"
                  }`}
                >
                  {status}
                </p>
              )}

              {/* Social Media Buttons */}
              <div className="flex items-center gap-3">
                {SOCIAL_LINKS.map(({ name, href, Icon, size }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/70! transition-all duration-300 hover:border-[#F58220] hover:bg-[#F58220] hover:text-[#102A43]!"
                  >
                    <Icon size={size} />
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
