import React from 'react'
import Products from './AllProducts';

export const metadata = {
    title: "Grocery Rack Products for Retail Stores | Arya Insulation",
    description: "Browse grocery rack products for shops and supermarkets. Compare wall, gondola, produce and storage options, then contact Arya Insulation for product details.",
    alternates: {
        canonical: "https://groceryracks.in/our-products",
    },
};

export default function page() {
    return (
        <Products />
    )
}
