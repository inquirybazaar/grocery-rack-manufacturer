import GroceryRacksByLoad from '@/components/city-pages/delhi/GroceryRacksByLoad'
import FAQSection from '@/components/city-pages/gurugram/FAQSection'
import GroceryRackAreas from '@/components/city-pages/gurugram/GroceryRackAreas'
import GroceryRackDepthGuide from '@/components/city-pages/gurugram/GroceryRackDepthGuide'
import CityHero from '@/components/city-pages/gurugram/Hero'
import ProjectsSection from '@/components/city-pages/gurugram/Projects'
import SpaceSavingRacks from '@/components/city-pages/gurugram/SpaceSavingRacks'
import StatsSection from '@/components/city-pages/gurugram/Stats'
import TestimonialsSection from '@/components/city-pages/gurugram/TestimonialsSection'
import React from 'react'

export default function Gurugram() {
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
            <FAQSection />
        </>
    )
}
