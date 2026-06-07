"use client"

import { useState } from 'react';
import { Heart, ShoppingCart, Star, Filter, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Header from '@/components/common/header/page';

export default function CrochetPage() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const products = [
    {
      id: 1,
      name: "Cherry Pop Keychain",
      price: 179,
      image: "/images/crochet/Cherry Pop Keychain.jpg",
      rating: 4.9,
      reviews: 167,
      category: "blankets",
      colors: ["Cream", "Beige", "White"]
    },
    {
      id: 2,
      name: "Creamy Blossom Clip",
      price: 90,
      image: "/images/crochet/Creamy Blossom Clip.jpg",
      rating: 5.0,
      reviews: 245,
      category: "toys",
      colors: ["Brown", "Pink", "Blue"]
    },
    {
      id: 3,
      name: "Lavender Dream Clip",
      price: 120,
      image: "/images/crochet/Lavender Dream Clip.jpg",
      rating: 4.7,
      reviews: 132,
      category: "home-decor",
      colors: ["Mustard", "Cream", "Gray"]
    },
    {
      id: 4,
      name: "Leafy Loop Decor",
      price: 249,
      image: "/images/crochet/Leafy Loop Decor.jpg",
      rating: 4.8,
      reviews: 198,
      category: "blankets",
      colors: ["Rainbow", "Pastel"]
    },
    {
      id: 5,
      name: "Marigold Bliss Garland",
      price: 349,
      image: "/images/crochet/Marigold Bliss Garland.jpg",
      rating: 4.9,
      reviews: 156,
      category: "decor",
      colors: ["Pink", "White", "Lavender"]
    },
    {
      id: 6,
      name: "Pastel Bloom Clip",
      price: 90,
      image: "/images/crochet/Pastel Bloom Clip.jpg",
      rating: 5.0,
      reviews: 289,
      category: "toys",
      colors: ["Blue", "Pink", "Purple"]
    },
    {
      id: 7,
      name: "Sunny Bloom Clip",
      price: 179,
      image: "/images/crochet/Sunny Bloom Clip.jpg",
      rating: 4.6,
      reviews: 94,
      category: "accessories",
      colors: ["Multicolor", "Vintage"]
    },
    {
      id: 8,
      name: "Sunshine Wrap",
      price: 250,
      image: "/images/crochet/Sunshine Wrap.jpg",
      rating: 4.8,
      reviews: 178,
      category: "home-decor",
      colors: ["Gray", "White", "Blush"]
    },
    // {
    //   id: 9,
    //   name: "Crochet Bunny Toy",
    //   price: 29.99,
    //   image: "/crochet/Cherry Pop Keychain.jpg",
    //   rating: 4.9,
    //   reviews: 212,
    //   category: "toys",
    //   colors: ["White", "Pink", "Gray"]
    // },
    // {
    //   id: 10,
    //   name: "Boho Wall Hanging",
    //   price: 45.99,
    //   image: "/crochet/Cherry Pop Keychain.jpg",
    //   rating: 4.7,
    //   reviews: 143,
    //   category: "decor",
    //   colors: ["Natural", "Cream", "Beige"]
    // },
    // {
    //   id: 11,
    //   name: "Crochet Baby Booties",
    //   price: 18.99,
    //   image: "/crochet/Cherry Pop Keychain.jpg",
    //   rating: 4.8,
    //   reviews: 267,
    //   category: "accessories",
    //   colors: ["Pink", "Blue", "Yellow"]
    // },
    // {
    //   id: 12,
    //   name: "Textured Throw Blanket",
    //   price: 72.99,
    //   image: "/crochet/Cherry Pop Keychain.jpg",
    //   rating: 4.9,
    //   reviews: 187,
    //   category: "blankets",
    //   colors: ["Sage", "Cream", "Terracotta"]
    // }
  ];

  const filteredProducts = products.filter(product => {
    if (selectedFilter === 'all') return true;
    return product.category === selectedFilter;
  }).filter(product => {
    if (priceRange === 'all') return true;
    if (priceRange === 'under100') return product.price < 100;
    if (priceRange === '100-300') return product.price >= 100 && product.price <= 300;
    if (priceRange === 'over300') return product.price > 300;
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-white">
        {/* <Header/> */}
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-4">
            <Sparkles className="w-12 h-12 text-amber-200" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Crochet Collection</h1>
          <p className="text-xl md:text-2xl mb-8 text-amber-100">
            Handmade with love, stitch by stitch
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <span className="bg-white text-gray-800 bg-opacity-20 px-4 py-2 rounded-full backdrop-blur-sm">🧶 100% Handmade</span>
            <span className="bg-white text-gray-800 bg-opacity-20 px-4 py-2 rounded-full backdrop-blur-sm">💕 Premium Yarn</span>
            <span className="bg-white text-gray-800 bg-opacity-20 px-4 py-2 rounded-full backdrop-blur-sm">🎁 Perfect Gifts</span>
            <span className="bg-white text-gray-800 bg-opacity-20 px-4 py-2 rounded-full backdrop-blur-sm">♻️ Eco-Friendly</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-amber-600" />
              <span className="font-semibold text-gray-700">Filters:</span>
            </div>
            
            <div className="flex flex-wrap gap-4">
              {/* Category Filter */}
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                <option value="blankets">Blankets</option>
                <option value="toys">Toys & Amigurumi</option>
                <option value="home-decor">Home Decor</option>
                <option value="accessories">Accessories</option>
                <option value="decor">Decorations</option>
              </select>

              {/* Price Filter */}
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
                <option value="all">All Prices</option>
                <option value="under100">Under ₹100</option>
                <option value="100-300">₹100 - ₹300</option>
                <option value="over300">Over ₹300</option>
              </select>

              {/* Sort By */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            {/* <p className="text-sm text-gray-600">
              Showing <span className="font-semibold text-amber-600">{filteredProducts.length}</span> products
            </p> */}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="w-full h-64 relative overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <button className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-lg hover:bg-rose-50 transition">
                  <Heart className="w-5 h-5 text-gray-600 hover:text-rose-600 transition" />
                </button>
                {product.rating >= 4.9 && (
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <Star className="w-3 h-3 fill-white" />
                    Bestseller
                  </div>
                )}
              </div>

              <div className="p-5">
                <h3 className="font-bold text-lg text-gray-800 mb-2 line-clamp-1">
                  {product.name}
                </h3>
                
                <div className="flex items-center gap-1 mb-3">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs text-gray-500">Colors:</span>
                  {product.colors.slice(0, 3).map((color, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-amber-50 px-2 py-1 rounded-full text-amber-700"
                    >
                      {color}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-amber-600">
                    ₹{product.price}
                  </span>
                  <button className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-2 rounded-full hover:shadow-lg transition duration-300 flex items-center gap-2">
                    <ShoppingCart className="w-4 h-4" />
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* About Crochet Section */}
        <div className="bg-gradient-to-r from-amber-100 via-orange-100 to-rose-100 rounded-3xl p-8 md:p-12 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            The Art of Crochet
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Why Choose Handmade Crochet?</h3>
              <p className="text-gray-700 leading-relaxed">
                Each crochet piece in our collection is lovingly crafted by hand using premium quality yarn. 
                Every stitch carries the warmth of human touch and the dedication of skilled artisans. 
                Our crochet items are not just products—they're treasured keepsakes that last for generations.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Perfect for Every Occasion</h3>
              <p className="text-gray-700 leading-relaxed">
                From cozy blankets that wrap you in warmth to adorable amigurumi toys that bring smiles, 
                our crochet collection offers something special for everyone. Each piece makes a thoughtful 
                gift for baby showers, birthdays, housewarmings, or simply to show someone you care.
              </p>
            </div>
          </div>
        </div>

        {/* Care Instructions */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Care Instructions</h3>
          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto text-center">
            <div>
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">🧺</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Gentle Wash</h4>
              <p className="text-sm text-gray-600">Hand wash in cold water with mild detergent</p>
            </div>
            <div>
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">☀️</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Air Dry</h4>
              <p className="text-sm text-gray-600">Lay flat to dry away from direct sunlight</p>
            </div>
            <div>
              <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">💝</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Store with Care</h4>
              <p className="text-sm text-gray-600">Keep in a cool, dry place to maintain softness</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}