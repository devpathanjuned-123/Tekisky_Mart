import React from 'react'
import { WishlistProvider } from './WishlistContext.jsx'
import { CartProvider } from './CartContext.jsx'
const AppProviders = ({ children }) => {
    return (
        <CartProvider>
            <WishlistProvider>
                {children}
            </WishlistProvider>
        </CartProvider>
    )
}

export default AppProviders
