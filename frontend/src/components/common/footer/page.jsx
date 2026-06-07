"use client";

import { useState } from "react";

export default function Footer() {
  const [isOpen, setIsOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  const categories = ["Ribbon", "Flowers", "Mandala", "Crochet"];

  return (
    <div>
      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="col-span-1 md:col-span-2 lg:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full flex items-center justify-center shadow-md">
                  <span className="text-white font-bold text-xl">K</span>
                </div>
                <span className="text-2xl font-bold text-white">kriPetals</span>
              </div>
              <p className="text-gray-400 mb-4">
                Crafting beautiful moments with handmade elegance. Premium
                quality ribbons, flowers, mandalas, and crochet items.
              </p>
              <div className="flex space-x-4">
                <a
                  href="#facebook"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-rose-600 transition"
                >
                  <span className="text-sm">f</span>
                </a>
                <a
                  href="#instagram"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-rose-600 transition"
                >
                  <span className="text-sm">📷</span>
                  
                </a>
                <a
                  href="#pinterest"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-rose-600 transition"
                >
                  <span className="text-sm">P</span>
                </a>
                <a
                  href="#twitter"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-rose-600 transition"
                >
                  <span className="text-sm">𝕏</span>
                </a>
              </div>
            </div>

            {/* Shop Categories */}
            <div>
              <h3 className="text-white font-semibold text-lg mb-4">Shop</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#ribbon" className="hover:text-rose-400 transition">
                    Ribbon
                  </a>
                </li>
                <li>
                  <a href="#flowers" className="hover:text-rose-400 transition">
                    Flowers
                  </a>
                </li>
                <li>
                  <a href="#mandala" className="hover:text-rose-400 transition">
                    Mandala
                  </a>
                </li>
                <li>
                  <a href="#crochet" className="hover:text-rose-400 transition">
                    Crochet
                  </a>
                </li>
                <li>
                  <a href="#new" className="hover:text-rose-400 transition">
                    New Arrivals
                  </a>
                </li>
                <li>
                  <a
                    href="#bestsellers"
                    className="hover:text-rose-400 transition"
                  >
                    Best Sellers
                  </a>
                </li>
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h3 className="text-white font-semibold text-lg mb-4">
                Customer Service
              </h3>
              <ul className="space-y-2">
                <li>
                  <a href="#about" className="hover:text-rose-400 transition">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-rose-400 transition">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a
                    href="#shipping"
                    className="hover:text-rose-400 transition"
                  >
                    Shipping Info
                  </a>
                </li>
                <li>
                  <a href="#returns" className="hover:text-rose-400 transition">
                    Returns & Exchanges
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-rose-400 transition">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#track" className="hover:text-rose-400 transition">
                    Track Order
                  </a>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="text-white font-semibold text-lg mb-4">
                Stay Connected
              </h3>
              <p className="text-gray-400 mb-4">
                Subscribe to get special offers and updates
              </p>
              <div className="flex flex-col space-y-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="px-4 py-2 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
                <button className="bg-gradient-to-r from-rose-600 to-pink-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition font-medium">
                  Subscribe
                </button>
              </div>
              <div className="mt-6">
                <h4 className="text-white font-medium mb-2">Payment Methods</h4>
                <div className="flex space-x-2">
                  <div className="w-10 h-7 bg-gray-800 rounded flex items-center justify-center text-xs">
                    VISA
                  </div>
                  <div className="w-10 h-7 bg-gray-800 rounded flex items-center justify-center text-xs">
                    MC
                  </div>
                  <div className="w-10 h-7 bg-gray-800 rounded flex items-center justify-center text-xs">
                    PP
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
              © 2025 KriPetals. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a
                href="#privacy"
                className="text-gray-500 hover:text-rose-400 text-sm transition"
              >
                Privacy Policy
              </a>
              <a
                href="#terms"
                className="text-gray-500 hover:text-rose-400 text-sm transition"
              >
                Terms of Service
              </a>
              <a
                href="#cookies"
                className="text-gray-500 hover:text-rose-400 text-sm transition"
              >
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
