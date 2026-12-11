import React from 'react'
import About from './About'

const canonicalUrl = `https://groceryracks.in/about-us`
export const metadata = {
    title: "Grocery Rack Company in Delhi | About Arya Insulation",
    description: "Arya Insulation Pvt. Ltd. designs and manufactures grocery racks for kirana, provision and supermarket stores, with a team of engineers and quality experts.",
    alternates: {
        canonical: canonicalUrl,
    },
};

export default function page() {
    return (
        <About />
    )
}
