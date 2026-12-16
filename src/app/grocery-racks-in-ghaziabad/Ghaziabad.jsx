import CityHero from "@/components/city-pages/noida/Hero";
import StatsSection from "@/components/city-pages/Stats";
import TestimonialsSection from "@/components/city-pages/Review";
import CityPageFaq from "@/components/city-pages/Faq";
import { Overview, RackShelves, FitSheet, FloorPlan, LocalProject, AreaShopfronts, ShopBill, QuotePath } from "@/components/city-pages/ghaziabad/Sections";
import Closing from "@/components/city-pages/ghaziabad/Closing";
import content from "@/components/city-pages/ghaziabad/ghaziabadContent";

export default function Ghaziabad() {
    return (
        <>
            <CityHero title={content.intro.title} text={content.intro.blocks[0].p.join("")} />
            <StatsSection />
            <Overview />
            <RackShelves />
            <FitSheet />
            <FloorPlan />
            <LocalProject />
            <AreaShopfronts />
            <ShopBill />
            <QuotePath />
            <TestimonialsSection />
            <CityPageFaq faqs={content.faqs} />
            <Closing />
        </>
    );
}
