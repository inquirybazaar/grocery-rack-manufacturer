import React from 'react'
import Products from './AllProducts';

export const metadata = {
    title: "Grocery Store Racks: 86 Designs | Arya Insulation",
    description: "Browse 86 grocery store racks: wall, double-sided, kirana, heavy-duty, masala and dry fruit, fruit and vegetable, and counter racks. Custom sizes on request.",
    alternates: {
        canonical: "https://groceryracks.in/our-products",
    },
};

export default function page() {
    return (
        <Products />
    )
}
