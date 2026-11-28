import AboutUs from '@/components/home/AboutUs'
import CategorySection from '@/components/home/CategorySection'
import ContactFormSection from '@/components/home/Contact'
import FAQSection from '@/components/home/Faq'
import Hero from '@/components/home/Hero'
import HowWeWork from '@/components/home/HowWeWork'
import IndustriesSlider from '@/components/home/Industry'
import ProductSlider from '@/components/home/ProductSlider'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import YoutubeShowcase from '@/components/home/YoutubeShowcase'
import React from 'react'

export default function page() {
  return (
    <>
      <Hero />
      <AboutUs />
      <CategorySection />
      <YoutubeShowcase />
      <ProductSlider />
      <WhyChooseUs />
      <IndustriesSlider />
      <HowWeWork />
      <TestimonialsSection />
      <FAQSection />
      <ContactFormSection />
    </>
  )
}