import React from 'react'
import About from './About'

const canonicalUrl = `https://groceryracks.in/about-us`
export const metadata = {
    title: "About Arya Insulation | Retail Rack Solutions",
    description: "Learn about Arya Insulation and its shelving solutions for kirana shops and supermarkets. Explore the product range and contact the team for business details.",
    alternates: {
        canonical: canonicalUrl,
    },
};

export default function page() {
    return (
        <About />
    )
}
