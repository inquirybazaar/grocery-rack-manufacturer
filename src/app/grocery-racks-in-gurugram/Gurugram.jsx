import GroceryRacksByLoad from '@/components/city-pages/delhi/GroceryRacksByLoad'
import GroceryRackAreas from '@/components/city-pages/gurugram/GroceryRackAreas'
import GroceryRackDepthGuide from '@/components/city-pages/gurugram/GroceryRackDepthGuide'
import CityHero from '@/components/city-pages/gurugram/Hero'
import ProjectsSection from '@/components/city-pages/gurugram/Projects'
import SpaceSavingRacks from '@/components/city-pages/gurugram/SpaceSavingRacks'
import StatsSection from '@/components/city-pages/Stats'
import TestimonialsSection from '@/components/city-pages/Review'
import CityPageFaq from '@/components/city-pages/Faq'
import React from 'react'

export default function Gurugram() {
    const faqs = [
        {
            question: "What is the price of grocery racks in Gurugram?",
            answer:
                "A wall grocery rack starts at ₹2.500, a corner rack at ₹3,500 and a pillar-wrap rack at ₹4,500. Use the space planner above for a budget for your shop.",
        },
        {
            question: "Can you make racks around a pillar in my shop?",
            answer:
                "Yes. We measure the pillar at the site visit and make a rack with shelves on all four sides, sized so it doesn't block the aisle.",
        },
        {
            question: "What depth should my grocery racks be?",
            answer:
                "Most grocery racks are 12–18 inches deep: shallower for spices and packets, deeper for atta, oil and detergents. The depth guide above lists each category.",
        },
        {
            question: "My shop is very small. Will grocery racks fit?",
            answer:
                "Yes. Even a 100 sq ft shop can hold a good range with slim wall racks, a corner unit and an over-counter shelf.",
        },
        {
            question: "Do you fit racks in basement shops?",
            answer:
                "Yes. Our racks come as knock-down packs that pass down narrow stairs, and we can add an under-stair rack to use that space too.",
        },
        {
            question: "Do you deliver to Dwarka Expressway and New Gurgaon?",
            answer:
                "Yes, on the same terms as the rest of Gurugram.",
        },
        {
            question: "What is your contact number in Gurugram?",
            answer:
                "Call or WhatsApp +918587901795, Mon–Sat, 9:30 am – 7 pm.",
        },
    ];
    return (
        <>
            <CityHero />
            <StatsSection />
            <GroceryRacksByLoad />
            <SpaceSavingRacks />
            <GroceryRackDepthGuide />
            <GroceryRackAreas />
            <ProjectsSection />
            <TestimonialsSection />
            <CityPageFaq faqs={faqs} />
        </>
    )
}
