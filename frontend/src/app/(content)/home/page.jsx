"use client"

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Star, Heart, ShoppingCart, ArrowRight, Package, Shield, Truck, Headphones, ChevronLeft, ChevronRight, Sparkles, Gift } from 'lucide-react';
import Header from '@/components/common/header/page';
import Footer from '@/components/common/footer/page';
import Image from 'next/image';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const router = useRouter()

  const heroSlides = [
    {
      title: 'Made with Love, Just for You 💖',
      subtitle: "I just started KriPetals this year, and every order means the world to me. Discover handmade crochet, flowers, and mandalas created with care.",
      cta: 'Be My First Supporters 🌸',
      gradient: 'from-rose-500 to-pink-600'
    },
    {
      title: 'New Creations Every Week ✨',
      subtitle: "I share my latest handmade pieces here — follow along to see what’s next!",
      cta: 'Follow My Journey',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Perfect Little Gifts 🎁',
      subtitle: "Each item is crafted with love — something unique for your loved ones (or yourself!).",
      cta: 'Explore Handmade',
      gradient: 'from-pink-500 to-rose-600'
    }
  ];

  const featuredProducts = [
    {
      id: 1,
      name: 'Enchanted Rose Garden Set',
      category: 'Flowers',
      image:'/images/ribbonflowers/Love Spell.jpg',
      price: 399,
      badge: 'Made with Love',
      description: 'Delicate handcrafted roses that never wilt',
      color: 'bg-rose-100'
    },
    {
      id: 2,
      name: 'Cherry Pop Keychain',
      image:'/images/crochet/Cherry Pop Keychain.jpg',
      category: 'Crochet',
      price: 180,
      badge: 'New Creation',
      description: 'Hand-crocheted warmth for those special moments',
      color: 'bg-amber-100'
    },
    {
      id: 3,
      name: 'Divine Beat',
      image:'/images/mandalas/Divine Beat.jpg',
      category: 'Mandala',
      price: 379,
      badge: 'Handmade',
      description: 'Intricate patterns that mesmerize and inspire',
      color: 'bg-blue-100'
    },
    {
      id: 4,
      name: 'Sunshine Wrap',
      image:'/images/crochet/Sunshine Wrap.jpg',
      category: 'Crochet',
      price: 250,
      badge: 'Made with Care',
      description: 'Soft, safe, and adorable for your little one',
      color: 'bg-sky-100'
    }
  ];

  const categories = [
    // { name: 'Ribbon', items: 10, description: 'Pretty ribbons for wrapping & crafts', color: 'from-purple-400 to-pink-400' },
    { name: 'Ribbon Flowers', items: 10, description: 'Handmade blooms that last forever', color: 'from-rose-400 to-red-400', path:'/ribbonflowers'},
    { name: 'Mandala', items: 5, description: 'Sacred art for your space', color: 'from-blue-400 to-purple-400', path:'/mandala' },
    { name: 'Crochet', items: 8, description: 'Cozy handmade crochet pieces', color: 'from-amber-400 to-orange-400', path:'/crochet' }
  ];

  const specialOffers = [
    { icon: Gift, title: 'Thank You for Supporting', description: 'Every order means the world to me 💕', color: 'bg-pink-100 text-pink-600' },
    { icon: Sparkles, title: 'One of a Kind', description: 'No two handmade pieces are exactly the same ✨', color: 'bg-rose-100 text-rose-600' },
    { icon: Heart, title: 'Made with Love', description: 'Each item is crafted by me, Krishi 🌸', color: 'bg-purple-100 text-purple-600' },
    { icon: Truck, title: 'Carefully Packed', description: 'Your order is wrapped with love & care 📦', color: 'bg-amber-100 text-amber-600' }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  return (
    <div className="bg-gray-50">
      {/* Hero Slider */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div key={index} className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} transition-opacity duration-700 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white px-4 max-w-4xl">
                <div className="mb-6 inline-block">
                  <Sparkles className="w-12 h-12 animate-pulse" />
                </div>
                <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">{slide.title}</h1>
                <p className="text-xl md:text-2xl mb-8 leading-relaxed">{slide.subtitle}</p>
                <button className="bg-white text-rose-600 px-10 py-4 rounded-full text-lg font-bold hover:shadow-2xl transition transform hover:scale-105 hover:bg-rose-50">
                  {slide.cta} →
                </button>
              </div>
            </div>
          </div>
        ))}

        <button onClick={prevSlide} className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 p-3 rounded-full transition shadow-lg">
          <ChevronLeft className="w-6 h-6 text-gray-800" />
        </button>
        <button onClick={nextSlide} className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 p-3 rounded-full transition shadow-lg">
          <ChevronRight className="w-6 h-6 text-gray-800" />
        </button>

        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
          {heroSlides.map((_, index) => (
            <button key={index} onClick={() => setCurrentSlide(index)} className={`w-3 h-3 rounded-full transition ${index === currentSlide ? 'bg-white w-8' : 'bg-white bg-opacity-50'}`} />
          ))}
        </div>
      </section>

      {/* Special Thank You Banner */}
      <section className="py-8 bg-gradient-to-r from-rose-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg md:text-xl font-semibold">
            💌 Thank you for being here! Use code <span className="bg-white text-rose-600 px-3 py-1 rounded-full font-bold mx-2">WELCOME10</span> for 10% off your first order 💕
          </p>
        </div>
      </section>

      {/* Why Choose KriPetals */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Why Choose KriPetals</h2>
            <p className="text-gray-600 text-lg">I’m just starting, and every order helps me grow 🌱</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {specialOffers.map((offer, index) => (
              <div key={index} className="text-center group hover:transform hover:scale-105 transition duration-300">
                <div className={`w-20 h-20 ${offer.color} rounded-full flex items-center justify-center mb-4 mx-auto group-hover:shadow-lg transition`}>
                  <offer.icon className="w-10 h-10" />
                </div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">{offer.title}</h3>
                <p className="text-gray-600">{offer.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Discover My Creations</h2>
            <p className="text-gray-600 text-lg">Things I love making for you 💕</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <div key={index} className="group cursor-pointer">
                <div onClick={()=> router.push(category.path)} className={`relative h-80 rounded-2xl bg-gradient-to-br ${category.color} shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden`}>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center">
                    <div className="transform group-hover:scale-110 transition duration-300">
                      <h3 className="text-3xl font-bold mb-2">{category.name}</h3>
                      <p className="text-lg mb-3 opacity-90">{category.description}</p>
                      <div className="inline-block bg-white text-gray-800 bg-opacity-20 backdrop-blur-sm px-4 py-2 rounded-full">
                        <p className="font-semibold">{category.items}+ items</p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition">
                    <button onClick={()=> router.push(category.path)} className="bg-white text-gray-800 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition cursor-pointer">
                      Explore →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Fresh & Handmade</h2>
              <p className="text-gray-600 text-lg">Some of my favorite creations 🌸</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition duration-300 group overflow-hidden">
                <div className={`relative h-64 ${product.color} flex items-center justify-center`}>
                  {product.badge && (
                    <span className="absolute top-4 left-4 px-4 py-1 text-sm font-bold text-white rounded-full z-10 shadow-lg bg-rose-500">
                      {product.badge}
                    </span>
                  )}
                  <div className="text-center p-6">
                    {/* <div className="text-6xl mb-4">
                      {product.category === 'Flowers' && '🌹'}
                      {product.category === 'Ribbon' && '🎀'}
                      {product.category === 'Mandala' && '🕉️'}
                      {product.category === 'Crochet' && '🧶'}
                    </div> */}
                    <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                    <p className="text-gray-600 font-medium">{product.category}</p>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-xl mb-2 text-gray-800 group-hover:text-rose-600 transition">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-3xl font-bold text-gray-800">₹{product.price}</span>
                    </div>
                    <button className="bg-gradient-to-r from-rose-600 to-pink-600 text-white p-3 rounded-full hover:shadow-lg transition transform hover:scale-110">
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Placeholder */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-pink-50 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Be the First to Review 💌</h2>
        <p className="text-gray-600 text-lg">Your feedback will help me grow and inspire others ✨</p>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 text-white text-center">
        <Sparkles className="w-16 h-16 mx-auto mb-6 animate-pulse" />
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Let’s Grow Together 🌱</h2>
        <p className="text-xl mb-8 leading-relaxed">I’m just starting out on Instagram, and I’d love for you to join me on this journey. Get updates on new creations and special discounts.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
          <input type="email" placeholder="Enter your email address" className="flex-1 px-6 py-4 rounded-full text-gray-800 focus:outline-none focus:ring-4 focus:ring-white text-lg" />
          <button className="bg-white text-rose-600 px-10 py-4 rounded-full font-bold hover:shadow-2xl transition transform hover:scale-105 text-lg">
            Count Me In 💌
          </button>
        </div>
        <p className="text-sm mt-4 opacity-90">✓ No spam, just love & updates</p>
      </section>
    </div>
  );
}
