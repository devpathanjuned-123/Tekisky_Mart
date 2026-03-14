
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const NavigationMenu = () => {
  const menuItems = [
    { label: 'HOME', path: '/' },
    { label: 'GIFT-ITEMS', path: '/category/gift-items' },
    { label: 'DATES', path: '/category/dates' },
    { label: 'PERFUMES', path: '/category/perfumes' },
    { label: 'OTHERS', path: '/category/others' },
    { label: 'CLOTHES', path: '/category/clothes' },
    { label: 'HOMEMADE SNACKS', path: '/category/homeMadeSnacks' },
    { label: 'CROCKERY', path: '/category/crockery' },
    { label: 'WATCHES', path: '/category/watches' },
    { label: 'MOBILES', path: '/category/mobiles' },
    { label: 'DRY FRUITS', path: '/category/dry-fruits' },
    { label: 'KIRANA DUKAAN', path: '/category/kirana-dukaan' },
    { label: 'PRE-ORDERS', path: '/category/pre-orders' },
    { label: 'Sell with Us', path: '/category/sell' },
    { label: 'Customer Support', path: '/category/support' }
  ];

  const scrollLeft = () => {
    document.getElementById('menu-container')?.scrollBy({
      left: -300,
      behavior: 'smooth'
    });
  };

  const scrollRight = () => {
    document.getElementById('menu-container')?.scrollBy({
      left: 300,
      behavior: 'smooth'
    });
  };

  return (
    <nav className="hidden lg:block w-full bg-blue-700 shadow-md relative">
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative flex items-center">

          <button onClick={scrollLeft} className="absolute left-0 z-10 bg-blue-800 p-2 rounded-r">
            <ChevronLeft size={24} />
          </button>

          <div
            id="menu-container"
            className="flex items-center gap-1 overflow-x-auto py-3 px-12"
          >
            {menuItems.map((item, index) => (
              <Link key={index} to={item.path}>
                <button className="text-white font-semibold text-sm whitespace-nowrap px-4 py-2 hover:underline underline-offset-10">
                  {item.label}
                </button>
              </Link>
            ))}
          </div>

          <button onClick={scrollRight} className="absolute right-0 z-10 bg-blue-800 p-2 rounded-l">
            <ChevronRight size={24} />
          </button>

        </div>
      </div>
    </nav>
  );
};

export default NavigationMenu;
