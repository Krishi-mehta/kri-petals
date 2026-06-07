"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Star,
  Heart,
  ShoppingCart,
  Sparkles,
  Award,
  Truck,
  Filter,
} from "lucide-react";

export default function RibbonPage() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState("all");

  const products = [
    {
      id: 1,
      name: "Sweet Blush",
      category: "decor",
      image: "/images/ribbonflowers/Sweet Blush.jpg",
      price: 499,
      rating: 4.9,
      reviews: 12,
      badge: "New Creation ✨",
      description:
        "Handpicked silk satin ribbon, perfect for gifting, crafts, and special moments.",
    },
    {
      id: 2,
      name: "Royal Whisper",
      category: "accessories",
      image: "/images/ribbonflowers/Royal Whisper.jpg",
      price: 399,
      rating: 4.8,
      reviews: 8,
      badge: "Made with Love 💕",
      description:
        "Soft velvet texture to add a personal, luxury touch to your creations.",
    },
    {
      id: 3,
      name: "Golden Blush",
      category: "home-decor",
      image: "/images/ribbonflowers/Golden Blush.jpg",
      price: 250,
      rating: 4.6,
      reviews: 25,
      badge: "Eco-Friendly ♻️",
      description:
        "Rustic natural burlap ribbon for handmade crafts, decor, and gifts.",
    },
    {
      id: 4,
      name: "Love Spell",
      category: "decor",
      image: "/images/ribbonflowers/Love Spell.jpg",
      price: 399,
      rating: 5.0,
      reviews: 18,
      badge: "Best Seller 💖",
      description:
        "Delicate lace-edged ribbon that adds charm and elegance to every creation.",
    },
    {
      id: 5,
      name: "Pretty & Pampered",
      category: "decor",
      image: "/images/ribbonflowers/Pretty & Pampered.jpg",
      price: 1300,
      rating: 5.0,
      reviews: 18,
      badge: "Best Seller 💖",
      description:
        "Delicate lace-edged ribbon that adds charm and elegance to every creation.",
    },
    {
      id: 6,
      name: "Rainbow Petals",
      category: "decor",
      image: "/images/ribbonflowers/Rainbow Petals.jpg",
      price: 449,
      rating: 5.0,
      reviews: 18,
      badge: "Best Seller 💖",
      description:
        "Delicate lace-edged ribbon that adds charm and elegance to every creation.",
    },
    {
      id: 7,
      name: "Soft Haze",
      category: "decor",
      image: "/images/ribbonflowers/Soft Haze.jpg",
      price: 99,
      rating: 5.0,
      reviews: 18,
      badge: "Best Seller 💖",
      description:
        "Delicate lace-edged ribbon that adds charm and elegance to every creation.",
    },
    {
      id: 8,
      name: "Sweet Aura",
      category: "decor",
      image: "/images/ribbonflowers/Sweet Aura.jpg",
      price: 99,
      rating: 5.0,
      reviews: 18,
      badge: "Best Seller 💖",
      description:
        "Delicate lace-edged ribbon that adds charm and elegance to every creation.",
    },
  ];

  // 🔸 Filter by category and price
  const filteredProducts = products.filter((product) => {
    const matchCategory =
      selectedFilter === "all" || product.category === selectedFilter;

    const matchPrice =
      priceRange === "all" ||
      (priceRange === "under300" && product.price < 300) ||
      (priceRange === "300-600" &&
        product.price >= 300 &&
        product.price <= 600) ||
      (priceRange === "over600" && product.price > 600);

    return matchCategory && matchPrice;
  });

  // 🔸 Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0;
  });

  const renderStars = (rating) => (
    <div className="flex items-center space-x-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < Math.floor(rating)
              ? "fill-yellow-400 text-yellow-400"
              : "text-gray-300"
          }`}
        />
      ))}
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* 🌸 Hero Section */}
      <section className="relative bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 text-white py-20 overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <div className="text-6xl mb-6">🎀</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Handmade Ribbons, Just for You 💖
          </h1>
          <p className="text-lg md:text-xl opacity-95">
            Every ribbon is chosen and packed with love. Perfect for small gifts,
            crafts, and special memories.
          </p>
          <p className="mt-4 text-base opacity-90">
            I’m just starting my little handmade journey, and your support means
            the world 🌸
          </p>
        </div>
      </section>

      {/* 💕 Trust Section */}
      <section className="bg-white py-8 border-b">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center justify-center space-x-3">
            <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-pink-600" />
            </div>
            <div>
              <p className="font-bold text-gray-800">Handmade with Love</p>
              <p className="text-sm text-gray-600">
                Every order is crafted & packed by me
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center space-x-3">
            <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center">
              <Award className="w-6 h-6 text-rose-600" />
            </div>
            <div>
              <p className="font-bold text-gray-800">Unique Creations</p>
              <p className="text-sm text-gray-600">
                No two ribbons are exactly the same
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center space-x-3">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <Truck className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="font-bold text-gray-800">Safe & Simple Delivery</p>
              <p className="text-sm text-gray-600">
                I carefully pack each order myself
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 🎨 Filter Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-6">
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
                <option value="decor">Decorations</option>
                <option value="home-decor">Home Decor</option>
                <option value="accessories">Accessories</option>
              </select>

              {/* Price Filter */}
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
                <option value="all">All Prices</option>
                <option value="under300">Under ₹300</option>
                <option value="300-600">₹300 - ₹500</option>
                <option value="over600">Over ₹500</option>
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
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* 🛍️ Products Section */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Explore My Ribbon Flowers
            </h2>
            <p className="text-gray-600">Simple, handmade, and made with love</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-lg transition duration-300 group"
              >
                <div className="w-full h-64 relative overflow-hidden rounded-t-2xl">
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
                  <h3 className="font-bold text-lg mb-2 text-gray-800 group-hover:text-pink-600 transition">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3">
                    {product.description}
                  </p>

                  <div className="flex items-center mb-3">
                    {renderStars(product.rating)}
                    <span className="ml-2 text-sm text-gray-600 font-semibold">
                      {product.rating} ({product.reviews})
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-800">
                      ₹{product.price}
                    </span>
                    <button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white p-3 rounded-full hover:shadow-lg transition">
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 💌 CTA Section */}
      <section className="py-16 bg-gradient-to-br from-pink-50 to-purple-50 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-5xl mb-6">💌</div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Want Something Custom?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            I’d love to create a ribbon just for you — whether it’s a color,
            length, or texture that makes your gift extra special.
          </p>
          <button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:shadow-xl transition">
            Request a Custom Ribbon →
          </button>
        </div>
      </section>
    </div>
  );
}
