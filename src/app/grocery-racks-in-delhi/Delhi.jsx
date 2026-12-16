import React from 'react'
import CityHero from '@/components/city-pages/delhi/Hero'
import StatsSection from '@/components/city-pages/Stats'
import DelhiRail from '@/components/city-pages/delhi/DelhiRail'
import Introduction from '@/components/city-pages/delhi/Introduction'
import RackTypes from '@/components/city-pages/delhi/RackTypes'
import CustomRacks from '@/components/city-pages/delhi/CustomRacks'
import SelectionGuide from '@/components/city-pages/delhi/SelectionGuide'
import WhyChoose from '@/components/city-pages/delhi/WhyChoose'
import DelhiProjectsSection from '@/components/city-pages/delhi/DelhiProjectsSection'
import SupplierSection from '@/components/city-pages/delhi/SupplierSection'
import QuotationGuide from '@/components/city-pages/delhi/QuotationGuide'
import TestimonialsSection from '@/components/city-pages/Review'
import QuoteCta from '@/components/city-pages/QuoteCta'
import CityPageFaq from '@/components/city-pages/Faq'
import FinalCta from '@/components/city-pages/delhi/FinalCta'
import content from '@/components/city-pages/delhi/delhiContent'

export default function Delhi() {
    return (
        <>
            <CityHero />
            <StatsSection />

            <div className="mx-auto max-w-[1400px] bg-white px-5 pt-6 md:px-10 lg:grid lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-14 lg:pt-12">
                <DelhiRail />

                <div className="min-w-0">
                    <Introduction />
                    <RackTypes />
                    <QuoteCta />
                    <CustomRacks />
                    <SelectionGuide />
                    <QuoteCta />
                    <WhyChoose />
                    <DelhiProjectsSection />
                    <QuoteCta />
                    <SupplierSection />
                    <QuotationGuide />
                </div>
            </div>

            <TestimonialsSection />
            <QuoteCta />
            <CityPageFaq faqs={content.faqs} />
            <FinalCta />
        </>
    )
}
