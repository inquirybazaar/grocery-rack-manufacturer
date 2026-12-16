import CityHero from "@/components/city-pages/noida/Hero";
import StatsSection from "@/components/city-pages/Stats";
import TestimonialsSection from "@/components/city-pages/Review";
import QuoteCta from '@/components/city-pages/QuoteCta'
import CityPageFaq from "@/components/city-pages/Faq";
import Overview from "@/components/city-pages/ghaziabad/Overview";
import RackTypes from "@/components/city-pages/ghaziabad/RackTypes";
import Customisation from "@/components/city-pages/ghaziabad/Customisation";
import LayoutPlanning from "@/components/city-pages/ghaziabad/LayoutPlanning";
import ProjectHighlight from "@/components/city-pages/ghaziabad/ProjectHighlight";
import ServiceAreas from "@/components/city-pages/ghaziabad/ServiceAreas";
import WhyChooseUs from "@/components/city-pages/ghaziabad/WhyChooseUs";
import QuotationSteps from "@/components/city-pages/ghaziabad/QuotationSteps";
import ClosingCta from "@/components/city-pages/ghaziabad/ClosingCta";
import content from "@/components/city-pages/ghaziabad/ghaziabadContent";

export default function Ghaziabad() {
    return (
        <>
            <CityHero title={content.intro.title} text={content.intro.blocks[0].p.join("")} />
            <StatsSection />
            <Overview />
            <RackTypes />
            <QuoteCta />
            <Customisation />
            <LayoutPlanning />
            <QuoteCta />
            <ProjectHighlight />
            <ServiceAreas />
            <QuoteCta />
            <WhyChooseUs />
            <QuotationSteps />
            <QuoteCta />
            <TestimonialsSection />
            <QuoteCta />
            <CityPageFaq faqs={content.faqs} />
            <ClosingCta />
        </>
    );
}
