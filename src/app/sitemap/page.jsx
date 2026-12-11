import React from 'react'
import Sitemap from './Sitemap'

export const metadata = {
    title: "Sitemap | Arya Insulation",
    description: "Find every page on the Arya Insulation grocery rack website: all 10 rack categories, products, projects, store setup articles and contact details.",
    alternates: {
        canonical: "https://groceryracks.in/sitemap",
    },
};

export default function page() {
    return (
        <Sitemap />
    )
}
