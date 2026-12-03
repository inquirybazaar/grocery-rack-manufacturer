import CityPageFaq from '@/components/city-pages/Faq'
import GroceryRackTypes from '@/components/city-pages/noida/GroceryRackTypes'
import CityHero from '@/components/city-pages/noida/Hero'
import NoidaAreas from '@/components/city-pages/noida/NoidaAreas'
import ProjectsSection from '@/components/city-pages/noida/Projects'
import ShopLayoutComparison from '@/components/city-pages/noida/ShopLayoutComparison'
import StatsSection from '@/components/city-pages/Stats'
import TestimonialsSection from '@/components/city-pages/Review'
import WeekendInstallation from '@/components/city-pages/noida/WeekendInstallation'
import React from 'react'

export default function Noida() {
    const faqs = [
        {
            question: "What is the price of a grocery rack in Noida?",
            answer:
                "A standard 6 ft × 3 ft grocery rack starts at ₹2,500, and a heavy-duty one at ₹3,500. See the price list above, or send us your shop size for an exact quote.",
        },
        {
            question: "How much weight can a grocery rack shelf hold?",
            answer:
                "Our standard shelf is rated up to 50 kg and our heavy-duty shelf up to 100 kg, spread evenly. The rating for each shelf is written on your quote. Use the load checker above to see what your stock needs.",
        },
        {
            question: "Why do grocery rack shelves bend?",
            answer:
                "Usually because the shelf is too thin for the load, or heavy packs are bunched in the middle. A reinforced shelf with the load spread along its length stays straight.",
        },
        {
            question: "Where should heavy items go on a grocery rack?",
            answer:
                "On the bottom two shelves. Heavy packs are safer to lift from there, and a rack with its weight low stays steady.",
        },
        {
            question: "Do you make racks for loose dal and spices?",
            answer:
                "Yes. Our bin racks hold [12–24] lidded bins with front scoop openings and price labels, sized for the varieties you sell.",
        },
        {
            question: "Do you make godown racks for wholesalers?",
            answer:
                "Yes. We supply slotted angle godown racks and bulk-bag platforms for back stores and wholesale godowns across Noida.",
        },
        {
            question: "What is your contact number in Noida?",
            answer:
                "Call or WhatsApp +918587901795, Mon–Sat, 9:30 am – 7 pm.",
        },
    ];
    return (
        <>
            <CityHero />
            <StatsSection />
            <GroceryRackTypes />
            <ShopLayoutComparison />
            <WeekendInstallation />
            <NoidaAreas />
            <ProjectsSection />
            <TestimonialsSection />
            <CityPageFaq faqs={faqs} />
        </>
    )
}
