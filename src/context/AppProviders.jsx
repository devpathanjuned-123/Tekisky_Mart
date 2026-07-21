import React from 'react'
import { WishlistProvider } from './WishlistContext.jsx'
import { CartProvider } from './CartContext.jsx'

import { SearchProvider } from './SearchContext.jsx'

const AppProviders = ({ children }) => {
    return (
        <SearchProvider>
            <CartProvider>
                <WishlistProvider>
                    {children}
                </WishlistProvider>
            </CartProvider>
        </SearchProvider>
    )
}

export default AppProviders
