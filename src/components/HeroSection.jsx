


import React from 'react'
import { useNavigate } from 'react-router-dom'
// import products from '../Data_/product';
import hero from '../assets/HeroSection_Img/hero-img.png'
// import Navbar from './Navbar';
const HeroSection = () => {
    const navigate = useNavigate();

    return (
        <div className='  hero bg-gradient-to-br from-[#0c1b2a] via-[#142a45] to-[#0f2138] min-h-[80vh] flex items-center justify-center px-6 md:px-12 py-12 overflow-hidden'>

            <div className='hero-container max-w-7xl w-full flex flex-col lg:flex-row items-center justify-between gap-12'>

                {/* left content */}
                <div className='hero-content text-white flex-1 text-center lg:text-left'>

                    <span className='badge inline-block bg-yellow-500/10 text-yellow-400 px-4 py-2 rounded-full text-sm font-semibold tracking-wide mb-6'>
                        ⚡ SAME DAY DELIVERY
                    </span>

                    <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight'>
                        Premium Essentials,
                        <br />
                        <span className='text-yellow-400'>Delivered in Minutes</span>
                    </h1>

                    <p className='mt-6 text-gray-300 text-sm sm:text-base md:text-lg max-w-xl mx-auto lg:mx-0'>
                        Experience the finest dates, perfumes, and dry fruits delivered
                        to your doorstep with our ultra-fast same-day service.
                    </p>

                    <div className='hero-btn mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start'>

                        <button
                            className='primary-btn bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-6 py-3 rounded-xl shadow-lg transition duration-300 w-full sm:w-auto'
                            onClick={() => navigate("products")}
                        >
                            Order Now →
                        </button>

                        <button
                            className='secondary-btn border border-gray-500 hover:border-yellow-400 hover:text-yellow-400 text-white px-6 py-3 rounded-xl transition duration-300 w-full sm:w-auto'
                            onClick={() => navigate("products")}
                        >
                            Browse Collection
                        </button>

                    </div>
                </div>

                {/* right image */}
                <div className='hero-image flex-1 hidden lg:flex justify-center'>
                    <img
                        src={hero}
                        alt="hero"
                        className='w-[450px] xl:w-[550px] h-auto object-contain rounded-2xl shadow-2xl'
                    />
                </div>

            </div>
        </div>
    )
}

export default HeroSection