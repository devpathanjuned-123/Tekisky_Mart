import { Link } from 'react-router-dom';
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Send,
  Heart
} from 'lucide-react';

import { useState } from 'react';

const Footer = () => {


  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300">

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">

          {/* Column 1: Company Info */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-4">
              <h2 className="text-white text-2xl font-bold">YourStore</h2>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              Your trusted online destination for premium perfumes, thoughtful gifts,
              and authentic dates. We bring quality products right to your doorstep
              with care and passion.
            </p>

            {/* Social Media Links */}
            <div className="mb-6">
              <h4 className="text-white font-semibold mb-3">Follow Us</h4>
              <div className="flex gap-3">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors group"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 hover:bg-pink-600 rounded-full flex items-center justify-center transition-colors group"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 hover:bg-blue-400 rounded-full flex items-center justify-center transition-colors group"
                  aria-label="Twitter"
                >
                  <Twitter className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors group"
                  aria-label="YouTube"
                >
                  <Youtube className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 hover:bg-blue-700 rounded-full flex items-center justify-center transition-colors group"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-sm hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-sm hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-sm hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  to="/deals"
                  className="text-sm hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  Hot Deals
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="text-sm hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Service */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-4">Customer Service</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/my-account"
                  className="text-sm hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  My Account
                </Link>
              </li>
              <li>
                <Link
                  to="/track-order"
                  className="text-sm hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  Track Order
                </Link>
              </li>
              <li>
                <Link
                  to="/shipping-policy"
                  className="text-sm hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/return-policy"
                  className="text-sm hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  Return & Refund
                </Link>
              </li>
              <li>
                <Link
                  to="/faq"
                  className="text-sm hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  to="/support"
                  className="text-sm hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  Customer Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-4">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group">
                <MapPin className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-sm leading-relaxed">
                    123 Shopping Street,<br />
                    WorkShop Road , Nanded,<br />
                    Maharashtra -431601 , India
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3 group">
                <Phone className="w-5 h-5 text-green-500 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <a
                  href="tel:+9359246038"
                  className="text-sm hover:text-white transition-colors"
                >
                  +919359246038
                </a>
              </li>
              <li className="flex items-center gap-3 group">
                <Mail className="w-5 h-5 text-red-500 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <a
                  href="mailto:support@yourstore.com"
                  className="text-sm hover:text-white transition-colors"
                >
                  support@yourstore.com
                </a>
              </li>
            </ul>

            {/* Business Hours */}
            <div className="mt-6 p-4 bg-gray-800 rounded-lg">
              <h5 className="text-white font-semibold text-sm mb-2">Business Hours</h5>
              <p className="text-xs">Mon - Sat: 9:00 AM - 8:00 PM</p>
              <p className="text-xs">Sunday: 10:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>

      
        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">

            {/* Copyright */}
            <div className="text-center lg:text-left">
              <p className="text-sm">
                © {new Date().getFullYear()} YourStore. All Rights Reserved.
              </p>
              <p className="text-xs mt-1 text-gray-500">
                Made with <Heart className="w-3 h-3 inline fill-red-500 text-red-500" /> in India
              </p>
            </div>


          </div>
        </div>


      </div>

      {/* Scroll to Top Button (Optional) */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-blue-600 text-white w-12 h-12 rounded-full shadow-lg hover:bg-blue-700 transition-colors flex items-center justify-center z-50"
        aria-label="Scroll to top"
      >
        ↑
      </button>
    </footer>
  );
};

export default Footer;