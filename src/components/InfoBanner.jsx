import React from 'react';
import { Plus } from 'lucide-react';

const InfoBanner = () => {
    const bannerItems = [
        { text: 'Delivery Within 24 Hours', icon: true },
        { text: 'Returns Without Questions', icon: true },
        { text: 'Quality Product At Best Price', icon: true },
        { text: 'Low Price Compare To Youre Retail Outlet ', icon: true },
        { text: 'Cheaper than Amazon and Flipkart', icon: true }
    ];

    // Items ko duplicate karte hain for continuous scroll
    const duplicatedItems = [...bannerItems, ...bannerItems, ...bannerItems];

    return (
        <div className="w-full bg-gray-100 border-t border-b border-gray-300 overflow-hidden">
            <div className="relative flex items-center py-4">
                {/* Continuous Scrolling Container */}
                <div className="flex animate-scroll">
                    {duplicatedItems.map((item, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-center gap-3 px-8 whitespace-nowrap"
                        >
                            <span className="text-blue-700 font-bold text-base lg:text-lg">
                                {item.text}
                            </span>
                            {item.icon && (
                                <Plus className="text-blue-700 w-5 h-5 " strokeWidth={3} />
                            )}
                        </div>
                    ))}
                </div>

                {/* Second duplicate for seamless loop */}
                <div className="flex animate-scroll" aria-hidden="true">
                    {duplicatedItems.map((item, index) => (
                        <div
                            key={`duplicate-${index}`}
                            className="flex items-center justify-center gap-3 px-8 whitespace-nowrap"
                        >
                            <span className="text-blue-700 font-bold text-base lg:text-lg">
                                {item.text}
                            </span>
                            {item.icon && (
                                <Plus className="text-blue-700 w-5 h-5 " strokeWidth={3} />
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* CSS Animation */}
            <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-scroll {
          animation: scroll 30s linear infinite;
        }

        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
        </div>
    );
};

export default InfoBanner;