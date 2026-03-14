import React from 'react'
import { Instagram, Facebook } from 'lucide-react';
const Navbar = () => {
    return (
        <div className="   w-full bg-gradient-to-r from-blue-700 to-blue-800 shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-12">
                    {/* Left Side - Social Media Icons */}
                    <div className="flex items-center gap-3 sm:gap-4">
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-blue-200 transition-colors duration-300 transform hover:scale-110"
                            aria-label="Instagram"
                        >
                            <Instagram className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2} />
                        </a>
                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-blue-200 transition-colors duration-300 transform hover:scale-110"
                            aria-label="Facebook"
                        >
                            <Facebook className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2} />
                        </a>
                    </div>

                    {/* Right Side - Delivery Text */}
                    <div className="text-white font-medium text-sm sm:text-base md:text-lg tracking-wide">
                        Delivery Only In Nanded
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar
