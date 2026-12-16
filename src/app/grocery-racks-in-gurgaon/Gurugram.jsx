import React from 'react'
import CityHero from '@/components/city-pages/gurugram/Hero'
import StatsSection from '@/components/city-pages/Stats'
import Introduction from '@/components/city-pages/gurugram/Introduction'
import RackExplorer from '@/components/city-pages/gurugram/RackExplorer'
import CustomRacks from '@/components/city-pages/gurugram/CustomRacks'
import LayoutPlanner from '@/components/city-pages/gurugram/LayoutPlanner'
import ProjectBanner from '@/components/city-pages/gurugram/ProjectBanner'
import WhyBento from '@/components/city-pages/gurugram/WhyBento'
import SupplierAreas from '@/components/city-pages/gurugram/SupplierAreas'
import QuoteBrief from '@/components/city-pages/gurugram/QuoteBrief'
import TestimonialsSection from '@/components/city-pages/Review'
import QuoteCta from '@/components/city-pages/QuoteCta'
import CityPageFaq from '@/components/city-pages/Faq'
import FinalBand from '@/components/city-pages/gurugram/FinalBand'
import content from '@/components/city-pages/gurugram/gurugramContent'

export default function Gurugram() {
    return (
        <>
            <CityHero />
            <StatsSection />
            <Introduction />
            <RackExplorer />
            <QuoteCta />
            <CustomRacks />
            <LayoutPlanner />
            <QuoteCta />
            <ProjectBanner />
            <WhyBento />
            <QuoteCta />
            <SupplierAreas />
            <QuoteBrief />
            <TestimonialsSection />
            <QuoteCta />
            <CityPageFaq faqs={content.faqs} />
            <FinalBand />
        </>
    )
}
