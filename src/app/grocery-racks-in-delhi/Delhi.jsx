import BinRackSection from '@/components/city-pages/delhi/BinRackSection'
import DelhiDeliverySection from '@/components/city-pages/delhi/DelhiDeliverySection'
import DelhiProjectsSection from '@/components/city-pages/delhi/DelhiProjectsSection'
import GroceryRackPriceSection from '@/components/city-pages/delhi/GroceryRackPriceSection'
import GroceryRacksByLoad from '@/components/city-pages/delhi/GroceryRacksByLoad'
import CityHero from '@/components/city-pages/delhi/Hero'
import StatsSection from '@/components/city-pages/Stats'
import CityPageFaq from '@/components/city-pages/Faq'
import TestimonialsSection from '@/components/city-pages/Review'
import React from 'react'

export default function Delhi() {
    const faqs = [
        {
            question: "What is the price of a grocery rack in Delhi?",
            answer:
                "A standard 6 ft × 3 ft grocery rack starts at ₹2,500-3,000, and a heavy-duty one at ₹4,000-5,000. See the price list above, or send us your shop size for an exact quote.",
        },
        {
            question: "How much weight can a grocery rack shelf hold?",
            answer:
                "Our standard shelf is rated up to 200 kg and our heavy-duty shelf up to 400 kg, spread evenly. The rating for each shelf is written on your quote. Use the load checker above to see what your stock needs.",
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
                "Yes. Our bin racks hold 12–24 lidded bins with front scoop openings and price labels, sized for the varieties you sell.",
        },
        {
            question: "Do you make godown racks for wholesalers?",
            answer:
                "Yes. We supply slotted angle godown racks and bulk-bag platforms for back stores and wholesale godowns across Delhi.",
        },
        {
            question: "What is your contact number in Delhi?",
            answer:
                "Call or WhatsApp +918587901795, Mon–Sat, 9:30 am – 7 pm.",
        },
    ];
    return (
        <>
            <CityHero />
            <StatsSection />
            <GroceryRacksByLoad />
            <BinRackSection />
            <GroceryRackPriceSection />
            <DelhiDeliverySection />
            <DelhiProjectsSection />
            <TestimonialsSection />
            <CityPageFaq faqs={faqs} />
        </>
    )
}
