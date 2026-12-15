import StatsSection from '@/components/city-pages/Stats'
import TestimonialsSection from '@/components/city-pages/Review'
import CityPageFaq from '@/components/city-pages/Faq'
import IndiaHero from '@/components/city-pages/india/Hero'
import Introduction from '@/components/city-pages/india/Introduction'
import RackTypes from '@/components/city-pages/india/RackTypes'
import BuyingGuide from '@/components/city-pages/india/BuyingGuide'
import MaterialsSection from '@/components/city-pages/india/MaterialsSection'
import LayoutPlanning from '@/components/city-pages/india/LayoutPlanning'
import ProcessSection from '@/components/city-pages/india/ProcessSection'
import WhyChooseSection from '@/components/city-pages/india/WhyChooseSection'
import ServiceAreas from '@/components/city-pages/india/ServiceAreas'
import QuotationGuide from '@/components/city-pages/india/QuotationGuide'
import FinalCta from '@/components/city-pages/india/FinalCta'
import React from 'react'

const faqs = [
    {
        question: "Who is a grocery rack manufacturer in India?",
        answer:
            "Arya Insulation Pvt. Ltd. manufactures grocery and supermarket shelving solutions for kirana shops, grocery stores, departmental stores and supermarkets. Its product range includes wall racks, double-sided racks, heavy-duty shelving and specialised display units.",
    },
    {
        question: "What types of grocery racks are available?",
        answer:
            "Common options include grocery wall racks, double-sided gondola racks, kirana shop racks, general store racks, departmental store racks, heavy-duty shelving, fruit and vegetable displays, hanging stands, counters and corner racks.",
    },
    {
        question: "Can grocery racks be customised according to store size?",
        answer:
            "Yes. Arya Insulation offers customised rack design discussions according to store dimensions, product categories, available space and display requirements. Final measurements and specifications should be confirmed before production.",
    },
    {
        question: "Which grocery racks are suitable for a small kirana shop?",
        answer:
            "Wall-mounted shelving, compact single-sided racks and suitable corner units are common options for smaller shops. The final choice depends on the available floor area, product categories and the quantity of stock to be displayed.",
    },
    {
        question: "What material is used to manufacture grocery display racks?",
        answer:
            "Material specifications can vary by model. Arya Insulation lists mild-steel construction and a powder-coated finish for its grocery wall rack. Ask the team to confirm the material and finish for the particular product you intend to purchase.",
    },
    {
        question: "Are heavy-duty grocery racks available?",
        answer:
            "Yes. Arya Insulation lists heavy-duty grocery racks in its product range. Buyers should confirm the applicable shelf load capacity, material thickness and structural specifications before placing an order.",
    },
    {
        question: "Do you provide supermarket racks for bulk orders?",
        answer:
            "Arya Insulation accepts bulk enquiries for supermarkets, retail businesses and commercial projects. Share your required quantities, store dimensions and preferred configurations to discuss your project.",
    },
    {
        question: "Do you serve customers outside Delhi NCR?",
        answer:
            "The website presents Arya Insulation's retail shelving work as serving businesses across India. Contact the team with your destination city and pincode to confirm delivery arrangements, freight and timelines.",
    },
    {
        question: "What factors determine the price of grocery racks?",
        answer:
            "Pricing depends on the rack design, dimensions, material specifications, shelf arrangement, finish, quantity and project requirements. A customised quotation is preferable to assuming one standard price for every configuration.",
    },
    {
        question: "How can I order grocery racks from Arya Insulation?",
        answer:
            "You can call our team or email your requirements. Share your city, store size, required rack categories, quantities and any reference photographs to begin the quotation process.",
    },
];

export default function India() {
    return (
        <>
            <IndiaHero />
            <StatsSection />
            <Introduction />
            <RackTypes />
            <BuyingGuide />
            <MaterialsSection />
            <LayoutPlanning />
            <ProcessSection />
            <WhyChooseSection />
            <ServiceAreas />
            <QuotationGuide />
            <TestimonialsSection />
            <CityPageFaq faqs={faqs} titleSuffix="About Grocery Racks" />
            <FinalCta />
        </>
    )
}
