
import React, { useState } from 'react';
import { Mic, ShoppingCart } from 'lucide-react';
import TekiskyMart from '../assets/TekiskyMart_logo.png'
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { useSearch } from '../context/SearchContext.jsx';
import products from '../Data_/product.js';
const SearchBar = () => {
    const { searchQuery, setSearchQuery } = useSearch();
    const filteredProducts = products.filter((item) => {
        return item.name.toLowerCase().includes(searchQuery.toLowerCase())
    })
    const cartItemCount = 1; // Cart mein items ki count
    const navigate = useNavigate();

    const handleSearch = () => {
        if (!searchQuery.trim()) return;
        navigate(`/search?query=${encodeURIComponent(searchQuery)}`);
    };

    const handleVoiceSearch = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.lang = "en-IN";
        recognition.start();
        recognition.onresult = (event) => {
            const text = event.results[0][0].transcript;

            console.log(text);
            setSearchQuery(text);   // search state dekegi text me 
            console.log("Filtered products", filteredProducts)
            navigate(`/search?query=${encodeURIComponent(text)}`)
        };
        console.log('Voice search activated');
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };
    const { cartItems } = useCart();

    const totalQty = cartItems.reduce((sum, item) => sum + item.qty, 0);
    return (
        <>
            <nav className=" w-full ">
                <div className="max-w-7xl mx-auto px-4 py-4">
                    <div className="flex items-center justify-between gap-4">

                        {/* Logo - Left Side */}
                        <div className="flex-shrink-  cursor-pointer">

                            <Link to="/">
                                <img

                                    src={TekiskyMart}
                                    alt="Tekisky Mart Logo"
                                    className="h-12 w-auto md:h-16 object-contain "
                                />

                            </Link>
                        </div>

                        {/* Search Bar - Center */}
                        <div className="flex-1 max-w-3xl mx-4">
                            <div className="relative w-full">
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    className="w-full px-6 py-3 border-2 border-blue-300 rounded-full focus:outline-none focus:border-blue-500 text-gray-700 pr-12 shadow-sm"
                                />
                                <button
                                    type="button"
                                    onClick={handleVoiceSearch}
                                    className=" cursor-pointer absolute right-4 top-1/2 transform -translate-y-1/2 text-blue-700 hover:text-blue-900 transition-colors"
                                    aria-label="Voice search"
                                >
                                    <Mic size={24} />
                                </button>
                            </div>
                        </div>

                        {/* Add to Cart Icon - Right Side */}
                        <div className="relative flex-shrink-">
                            <button

                                onClick={() => navigate('/cart')}
                                className="flex items-center justify-center hover:opacity-80 transition-opacity"
                                aria-label="Shopping cart"

                            >

                                <ShoppingCart className="text-blue-700 w-8 h-8 md:w-10 md:h-10 cursor-pointer" strokeWidth={2} />
                                {/* Cart Text */}
                                <span className="text-black text-sm md:text-base font-medium">
                                    Cart
                                </span>
                                {totalQty > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-blue-700 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">

                                        {totalQty}


                                    </span>
                                )}
                            </button>
                        </div>

                    </div>
                </div>
            </nav>

        </>
    )
}

export default SearchBar
