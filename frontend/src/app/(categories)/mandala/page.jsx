"use client"

import { useState } from 'react';
import { Heart, ShoppingCart, Star, Filter, ChevronDown } from 'lucide-react';
import Header from '@/components/common/header/page';
import Image from 'next/image';

export default function MandalaPage() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const products = [
    {
      id: 1,
      name: "Divine Beat Mandala",
      price: 379,
      image: "/images/mandalas/Divine Beat.jpg",
      rating: 4.8,
      reviews: 124,
      category: "wall-art",
      colors: ["Orange", "Red", "Yellow"]
    },
    {
      id: 2,
      name: "Floral Board Mandala",
      price: 179,
      image: "/images/mandalas/Floral Board.jpg",
      rating: 4.9,
      reviews: 98,
      category: "wall-art",
      colors: ["Blue", "White", "Gold"]
    },
    {
      id: 3,
      name: "Ganesha Glow Art",
      price: 119,
      image: "/images/mandalas/Ganesha Glow.jpg",
      rating: 4.7,
      reviews: 156,
      category: "wall-art",
      colors: ["Purple", "Pink", "Gold"]
    },
    {
      id: 4,
      name: "Mint Glow Mandala Art",
      price: 499,
      image: "/images/mandalas/Mint Glow.jpg",
      rating: 4.6,
      reviews: 87,
      category: "home-decor",
      colors: ["Multicolor"]
    },
    {
      id: 5,
      name: "Ocean Dream Mandala",
      price: 679,
      image: "/images/mandalas/Ocean Dream.jpg",
      rating: 5.0,
      reviews: 203,
      category: "wall-art",
      colors: ["Gold", "Black"]
    },
    {
      id: 6,
      name: "Radha Charm",
      price: 119,
      image: "/images/mandalas/Radha Charm.jpg",
      rating: 4.8,
      reviews: 142,
      category: "home-decor",
      colors: ["Beige", "White", "Brown"]
    },
    // {
    //   id: 7,
    //   name: "Teal Mandala Canvas",
    //   price: 55.99,
    //   image: "https://images.unsplash.com/photo-1604076850742-4c7221f3101b?w=400&h=400&fit=crop",
    //   rating: 4.7,
    //   reviews: 91,
    //   category: "wall-art",
    //   colors: ["Teal", "White"]
    // },
    // {
    //   id: 8,
    //   name: "Mandala Table Runner",
    //   price: 29.99,
    //   image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=400&h=400&fit=crop",
    //   rating: 4.5,
    //   reviews: 64,
    //   category: "home-decor",
    //   colors: ["Red", "Gold", "White"]
    // }
  ];

  const filteredProducts = products.filter(product => {
    if (selectedFilter === 'all') return true;
    return product.category === selectedFilter;
  }).filter(product => {
    if (priceRange === 'all') return true;
    if (priceRange === 'under300') return product.price < 300;
    if (priceRange === '300-500') return product.price >= 300 && product.price <= 500;
    if (priceRange === 'over500') return product.price > 500;
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
        {/* <Header/> */}
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Mandala Collection</h1>
          <p className="text-xl md:text-2xl mb-8 text-purple-100">
            Sacred geometry and intricate designs for your space
          </p>
          <div className="flex justify-center gap-4 text-sm">
            <span className="bg-white text-gray-800 bg-opacity-20 px-4 py-2 rounded-full backdrop-blur-sm">✨ Handcrafted</span>
            <span className="bg-white text-gray-800 bg-opacity-20 px-4 py-2 rounded-full backdrop-blur-sm">🎨 Unique Designs</span>
            <span className="bg-white text-gray-800 bg-opacity-20 px-4 py-2 rounded-full backdrop-blur-sm">💝 Made with Love</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-purple-600" />
              <span className="font-semibold text-gray-700">Filters:</span>
            </div>
            
            <div className="flex flex-wrap gap-4">
              {/* Category Filter */}
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                <option value="wall-art">Wall Art</option>
                <option value="home-decor">Home Decor</option>
              </select>

              {/* Price Filter */}
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Prices</option>
                <option value="under300">Under ₹300</option>
                <option value="300-500">₹300 - ₹500</option>
                <option value="over500">Over ₹500</option>
              </select>

              {/* Sort By */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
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
                <div className="absolute top-4 left-4 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  New
                </div>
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
                            ? 'fill-yellow-400 text-yellow-400'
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
                      className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-700"
                    >
                      {color}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-purple-600">
                    ₹{product.price}
                  </span>
                  <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full hover:shadow-lg transition duration-300 flex items-center gap-2">
                    <ShoppingCart className="w-4 h-4" />
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* About Mandala Section */}
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-3xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">
            The Art of Mandala
          </h2>
          <p className="text-gray-700 text-center max-w-3xl mx-auto leading-relaxed">
            Mandalas are sacred geometric designs that represent the universe in Hindu and Buddhist symbolism. 
            Each piece in our collection is carefully handcrafted with intention and mindfulness, bringing 
            peace, balance, and beauty to your home. Our mandala art pieces serve as meditation tools, 
            decorative elements, and meaningful gifts that inspire tranquility and spiritual connection.
          </p>
        </div>
      </div>
    </div>
  );
}