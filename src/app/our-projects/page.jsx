import React from 'react'
import Projects from './Projects'

export const metadata = {
    title: "Grocery Rack Installation Projects | Arya Insulation",
    description: "See grocery and kirana store rack installations by Arya Insulation. Real store setups with wall, gondola and counter racks to help you plan your own shop.",
    alternates: {
        canonical: "https://groceryracks.in/our-projects",
    },
};

export default function page() {
    return (
        <Projects />
    )
}
