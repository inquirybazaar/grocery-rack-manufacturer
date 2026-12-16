import React from 'react'
import CityHero from '@/components/city-pages/noida/Hero'
import StatsSection from '@/components/city-pages/Stats'
import StoreIntro from '@/components/city-pages/noida/StoreIntro'
import RackAisle from '@/components/city-pages/noida/RackAisle'
import CustomTags from '@/components/city-pages/noida/CustomTags'
import FloorWalk from '@/components/city-pages/noida/FloorWalk'
import ProjectShowcase from '@/components/city-pages/noida/ProjectShowcase'
import ShelfReasons from '@/components/city-pages/noida/ShelfReasons'
import DeliveryRoute from '@/components/city-pages/noida/DeliveryRoute'
import QuoteChecklist from '@/components/city-pages/noida/QuoteChecklist'
import TestimonialsSection from '@/components/city-pages/Review'
import QuoteCta from '@/components/city-pages/QuoteCta'
import CityPageFaq from '@/components/city-pages/Faq'
import ClosingCta from '@/components/city-pages/noida/ClosingCta'
import content from '@/components/city-pages/noida/noidaContent'

export default function Noida() {
    return (
        <>
            <CityHero />
            <StatsSection />
            <StoreIntro />
            <RackAisle />
            <QuoteCta />
            <CustomTags />
            <FloorWalk />
            <QuoteCta />
            <ProjectShowcase />
            <ShelfReasons />
            <QuoteCta />
            <DeliveryRoute />
            <QuoteChecklist />
            <TestimonialsSection />
            <QuoteCta />
            <CityPageFaq faqs={content.faqs} />
            <ClosingCta />
        </>
    )
}
