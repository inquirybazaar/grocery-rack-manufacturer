import FAQSection from '@/components/city-pages/noida/FAQSection'
import GroceryRackTypes from '@/components/city-pages/noida/GroceryRackTypes'
import CityHero from '@/components/city-pages/noida/Hero'
import NoidaAreas from '@/components/city-pages/noida/NoidaAreas'
import ProjectsSection from '@/components/city-pages/noida/Projects'
import ShopLayoutComparison from '@/components/city-pages/noida/ShopLayoutComparison'
import StatsSection from '@/components/city-pages/noida/Stats'
import TestimonialsSection from '@/components/city-pages/noida/TestimonialsSection'
import WeekendInstallation from '@/components/city-pages/noida/WeekendInstallation'
import React from 'react'

export default function Noida() {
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
            <FAQSection />
        </>
    )
}
