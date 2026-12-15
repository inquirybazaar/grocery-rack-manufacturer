import React from 'react'
import CityHero from '@/components/city-pages/delhi/Hero'
import Introduction from '@/components/city-pages/delhi/Introduction'
import RackTypes from '@/components/city-pages/delhi/RackTypes'
import CustomRacks from '@/components/city-pages/delhi/CustomRacks'
import SelectionGuide from '@/components/city-pages/delhi/SelectionGuide'
import WhyChoose from '@/components/city-pages/delhi/WhyChoose'
import DelhiProjectsSection from '@/components/city-pages/delhi/DelhiProjectsSection'
import SupplierSection from '@/components/city-pages/delhi/SupplierSection'
import QuotationGuide from '@/components/city-pages/delhi/QuotationGuide'
import FinalCta from '@/components/city-pages/delhi/FinalCta'
import CityPageFaq from '@/components/city-pages/Faq'
import content from '@/components/city-pages/delhi/delhiContent'

export default function Delhi() {
    return (
        <>
            <CityHero />
            <Introduction />
            <RackTypes />
            <CustomRacks />
            <SelectionGuide />
            <WhyChoose />
            <DelhiProjectsSection />
            <SupplierSection />
            <QuotationGuide />
            <CityPageFaq faqs={content.faqs} />
            <FinalCta />
        </>
    )
}
