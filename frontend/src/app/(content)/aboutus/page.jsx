"use client"

import { Heart, Users, Award, Sparkles, Target, Eye, MapPin, Mail, Phone } from 'lucide-react';

export default function AboutUsPage() {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-rose-600 via-pink-600 to-purple-600 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-block mb-6">
              <Sparkles className="w-16 h-16 animate-pulse" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Handmade with Love — Ribbons, Mandalas & Crochet
            </h1>
            <p className="text-xl md:text-2xl leading-relaxed opacity-95">
              Hi, I’m Krishi 💕 Welcome to KriPetals!  
              I create Satin Ribbons, Mandala Art, and Crochet pieces — each made by hand with care to bring joy and meaning to your special moments.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-gradient-to-br from-rose-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">My Story</h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  I started KriPetals in 2024 as a small passion project. At first, I focused on Satin Ribbons, but soon my love for creativity led me to explore Mandala Art and Crochet too.  
                </p>
                <p>
                  Now, I enjoy offering all three — ribbons to make gifts special, crochet pieces to bring warmth, and mandalas to inspire peace and positivity 🌸.
                </p>
                <p className="font-semibold text-rose-600">
                  Every piece is handmade with love, patience, and a personal touch — because I believe handmade creations carry feelings that factory-made items never can 💖.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-rose-400 to-pink-500 rounded-3xl h-96 flex items-center justify-center shadow-2xl transform hover:scale-105 transition duration-300">
                <div className="text-center text-white p-8">
                  <Heart className="w-32 h-32 mx-auto mb-4" />
                  <p className="text-2xl font-bold">Handmade Creations</p>
                  <p className="text-lg">Since 2024</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="bg-gradient-to-br from-rose-100 to-pink-100 rounded-3xl p-10 shadow-lg hover:shadow-2xl transition">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-500 rounded-full flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-4">My Mission</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                To spread happiness through handmade creations 🎀🧶🎨.  
                Whether it’s a ribbon, a crochet piece, or a mandala, I want each item to feel unique, heartfelt, and meaningful for you.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-10 shadow-lg hover:shadow-2xl transition">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-4">My Vision</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                To grow KriPetals step by step, exploring new creative ideas and sharing handmade art with more people.  
                My dream is to see my ribbons, mandalas, and crochet bringing smiles and positivity to homes everywhere 🌼.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-600">I’d love to hear from you!</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Location</h3>
              <p className="text-gray-600">Handmade from my small home studio 💕</p>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Email Me</h3>
              <p className="text-gray-600">kripetals@gmail.com</p>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">DM / Call</h3>
              <p className="text-gray-600">Instagram: @kripetals<br />WhatsApp: +91-XXXXXXXXXX</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="w-16 h-16 mx-auto mb-6 animate-pulse" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Let’s Stay Connected</h2>
          <p className="text-xl mb-8 leading-relaxed">
            I’m just starting this handmade journey 🌸.  
            Be part of KriPetals from the very beginning — whether you love ribbons, crochet, or mandalas, your support means the world to me 💖.
          </p>
          <a 
          href="https://www.instagram.com/kri_petals/"
          target="_blank"
          className="bg-white text-rose-600 px-10 py-4 rounded-full text-lg font-bold hover:shadow-2xl transition transform hover:scale-105">
            DM Me on Instagram →
          </a>
        </div>
      </section>
    </div>
  );
}
