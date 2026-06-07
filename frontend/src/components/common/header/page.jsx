"use client"

import { useState } from 'react';
import { Menu, X, ChevronDown, LogOut, ShoppingCart, User, Search } from 'lucide-react';
import { useRouter, usePathname } from "next/navigation";
// import RibbonPage from '@/app/categories/ribbonflowers/page';


export default function Header() {
    const router = useRouter()
  const [isOpen, setIsOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  const categories = ['Ribbon Flowers', 'Mandala', 'Crochet'];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-rose-50 border-b border-rose-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-10 text-sm">
            <div className="text-gray-600">
              ✨ Free shipping on orders over $50
            </div>
            <div className="flex items-center space-x-4">
              <a href="#track" className="text-gray-600 hover:text-rose-600 transition">Track Order</a>
              <a href="#help" className="text-gray-600 hover:text-rose-600 transition">Help</a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#home" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-xl">K</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
                kriPetals
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <a onClick={() => router.push("/home")} className="text-gray-700 hover:text-rose-600 transition duration-200 font-medium cursor-pointer">
              Home
            </a>
            
            {/* Category Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                className="flex items-center text-gray-700 hover:text-rose-600 transition duration-200 font-medium cursor-pointer"
                onBlur={() => setTimeout(() => setIsCategoryOpen(false), 200)}
              >
                Categories
                <ChevronDown className={`ml-1 w-4 h-4 transition-transform ${isCategoryOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isCategoryOpen && (
                <div className="absolute left-0 mt-2 w-56 bg-white rounded-lg shadow-xl py-2 border border-gray-100">
                  <a
                    onClick={() => router.push("/ribbonflowers")}
                    className="block px-4 py-3 text-gray-700 hover:bg-rose-50 hover:text-rose-600 transition duration-200 cursor-pointer"
                  >
                    Ribbon Flowers
                  </a>
                  <a
                    onClick={() => router.push("/mandala")}
                    className="block px-4 py-3 text-gray-700 hover:bg-rose-50 hover:text-rose-600 transition duration-200 cursor-pointer"
                  >
                    Mandala
                  </a>
                  <a
                    onClick={() => router.push("/crochet")}
                    className="block px-4 py-3 text-gray-700 hover:bg-rose-50 hover:text-rose-600 transition duration-200 cursor-pointer"
                  >
                    Crochet
                  </a>
                </div>
              )}
            </div>

            <a onClick={() => router.push("/aboutus")} className="text-gray-700 hover:text-rose-600 transition duration-200 font-medium cursor-pointer">
              About Us
            </a>
            <a onClick={() => router.push("/contactus")} className="text-gray-700 hover:text-rose-600 transition duration-200 font-medium cursor-pointer">
              Contact
            </a>
          </div>

          {/* Right Side Icons */}
          <div className="hidden lg:flex items-center space-x-4">
            <button className="p-2 text-gray-600 hover:text-rose-600 transition cursor-pointer">
              <Search onClick={()=> router.push("/search")} className="w-5 h-5 "  />
            </button>
            <button className="p-2 text-gray-600 hover:text-rose-600 transition cursor-pointer">
              <User onClick={()=> router.push("/profile")} className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-600 hover:text-rose-600 transition relative cursor-pointer">
              <ShoppingCart onClick={()=> router.push("/cart")} className="w-5 h-5" />
              <span className="absolute top-0 right-0 bg-rose-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                0
              </span>
            </button>
            <button className="flex items-center bg-gradient-to-r from-rose-600 to-pink-600 text-white px-5 py-2 rounded-full hover:shadow-lg transition duration-200 font-medium cursor-pointer">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center space-x-3">
            <button className="p-2 text-gray-600">
              <ShoppingCart className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-rose-600 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white">
          <div className="px-4 pt-2 pb-4 space-y-1">
            <a
              href="#home"
              className="block px-4 py-3 text-gray-700 hover:bg-rose-50 hover:text-rose-600 rounded-lg font-medium transition cursor-pointer"
            >
              Home
            </a>
            
            {/* Mobile Category Section */}
            <div>
              <button
                onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                className="flex items-center justify-between w-full px-4 py-3 text-gray-700 hover:bg-rose-50 hover:text-rose-600 rounded-lg font-medium transition"
              >
                Categories
                <ChevronDown className={`w-4 h-4 transition-transform ${isCategoryOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isCategoryOpen && (
                <div className="pl-4 space-y-1 mt-1">
                  {categories.map((category) => (
                    <a
                      key={category}
                      href={`#${category.toLowerCase()}`}
                      className="block px-4 py-2 text-gray-600 hover:bg-rose-50 hover:text-rose-600 rounded-lg transition"
                    >
                      {category}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#about"
              className="block px-4 py-3 text-gray-700 hover:bg-rose-50 hover:text-rose-600 rounded-lg font-medium transition"
            >
              About Us
            </a>
            <a
              href="#contact"
              className="block px-4 py-3 text-gray-700 hover:bg-rose-50 hover:text-rose-600 rounded-lg font-medium transition"
            >
              Contact
            </a>

            <div className="pt-4 border-t border-gray-200 mt-4 space-y-2">
              <button className="flex items-center w-full px-4 py-3 text-gray-700 hover:bg-rose-50 rounded-lg transition">
                <Search className="w-5 h-5 mr-3" />
                Search
              </button>
              <button className="flex items-center w-full px-4 py-3 text-gray-700 hover:bg-rose-50 rounded-lg transition">
                <User className="w-5 h-5 mr-3" />
                My Account
              </button>
              <button className="flex items-center justify-center w-full bg-gradient-to-r from-rose-600 to-pink-600 text-white px-4 py-3 rounded-lg hover:shadow-lg transition font-medium">
                <LogOut className="w-5 h-5 mr-2" />
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}