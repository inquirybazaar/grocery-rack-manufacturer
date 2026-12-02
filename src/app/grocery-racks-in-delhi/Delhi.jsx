import BinRackSection from '@/components/city-pages/delhi/BinRackSection'
import DelhiDeliverySection from '@/components/city-pages/delhi/DelhiDeliverySection'
import DelhiProjectsSection from '@/components/city-pages/delhi/DelhiProjectsSection'
import FAQSection from '@/components/city-pages/delhi/FAQSection'
import GroceryRackPriceSection from '@/components/city-pages/delhi/GroceryRackPriceSection'
import GroceryRacksByLoad from '@/components/city-pages/delhi/GroceryRacksByLoad'
import CityHero from '@/components/city-pages/delhi/Hero'
import StatsSection from '@/components/city-pages/delhi/Stats'
import TestimonialsSection from '@/components/city-pages/delhi/TestimonialsSection'
import React from 'react'

export default function Delhi() {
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
            <FAQSection />
        </>
    )
}
