"use client"

import { useState } from 'react';
import { MapPin, Mail, Phone, Clock, Send, MessageCircle, HelpCircle, ShoppingBag, Heart, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import Header from '@/components/common/header/page';

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Our Workspace',
      details: ['Handmade with love from Ahmedabad, India'],
      color: 'from-rose-500 to-pink-500'
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['kripetals@gmail.com'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Phone,
      title: 'Call / WhatsApp',
      details: ['+91 98765 43210'],
      color: 'from-blue-500 to-purple-500'
    },
    {
      icon: Clock,
      title: 'Timings',
      details: ['We usually reply within 24 hours', 'Custom order discussions by appointment'],
      color: 'from-amber-500 to-rose-500'
    }
  ];

  const quickHelp = [
    {
      icon: ShoppingBag,
      title: 'Order Support',
      description: 'Get help with your recent handmade order',
      link: '#orders'
    },
    {
      icon: HelpCircle,
      title: 'FAQs',
      description: 'Answers to common questions',
      link: '#faq'
    },
    {
      icon: MessageCircle,
      title: 'DM on Instagram',
      description: 'Quickest way to reach us 💬',
      link: '#chat'
    },
    {
      icon: Heart,
      title: 'Feedback',
      description: 'Tell us how you liked your handmade piece',
      link: '#feedback'
    }
  ];

  const socialLinks = [
    // { icon: Facebook, name: 'Facebook', link: '#', color: 'hover:text-blue-600' },
    { icon: Instagram, name: 'Instagram', link: 'https://www.instagram.com/kri_petals/', color: 'hover:text-pink-600' },
    // { icon: Twitter, name: 'Twitter', link: '#', color: 'hover:text-sky-600' },
    // { icon: Linkedin, name: 'LinkedIn', link: '#', color: 'hover:text-blue-700' }
  ];

  const faqs = [
    {
      q: "Do you accept custom orders?",
      a: "Yes! Whether it’s a satin ribbon design, mandala artwork, or a crochet piece, we love creating custom handmade products just for you."
    },
    {
      q: "What are your delivery timelines?",
      a: "Most items are shipped within 3-5 business days. Custom orders may take a little longer depending on the work involved."
    },
    {
      q: "Can I return or exchange items?",
      a: "Since everything is handmade with care, we currently accept returns only for damaged products. Please reach out if you face an issue."
    },
    {
      q: "How do I place an order?",
      a: "You can order through Instagram DM or email us directly. Website order support will be coming soon."
    }
  ];

  return (
    <div className="bg-gray-50">
        {/* <Header/> */}
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-rose-600 via-pink-600 to-purple-600 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-48 h-48 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <MessageCircle className="w-16 h-16 mx-auto mb-6 animate-pulse" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Get in Touch
            </h1>
            <p className="text-xl md:text-2xl leading-relaxed opacity-95">
            Have a question, a custom idea, or just want to say hi?  
            We’d love to hear from you and make something special together.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Help Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Quick Help</h2>
            <p className="text-gray-600 text-lg">NNeed support with your handmade order or have a custom request? Choose an option below</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {quickHelp.map((help, index) => (
              <a
                key={index}
                href={help.link}
                className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-6 text-center hover:shadow-xl transition duration-300 transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <help.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-800 mb-2">{help.title}</h3>
                <p className="text-gray-600 text-sm">{help.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Send Us a Message</h2>
              <p className="text-gray-600 mb-8">Fill out the form below and we'll get back to you soon</p>

              {submitted && (
                <div className="mb-6 bg-green-50 border-l-4 border-green-500 p-4 rounded">
                  <p className="text-green-700 font-semibold">✓ Thank you! Your message has been sent successfully.</p>
                  <p className="text-green-600 text-sm">We’ll reply shortly.</p>
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 transition"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 transition"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 transition"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Subject *</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 transition"
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="order">Order Support</option>
                    <option value="product">Product Question</option>
                    <option value="custom">Custom Order</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 transition resize-none"
                    placeholder="Tell us how we can help you..."
                  ></textarea>
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-rose-600 to-pink-600 text-white py-4 rounded-lg font-bold text-lg hover:shadow-xl transition transform hover:scale-105 flex items-center justify-center"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </button>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">Get In Touch</h2>
                <p className="text-gray-600 mb-8">Reach us directly via email, phone, or Instagram</p>
              </div>

              {contactInfo.map((info, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
                  <div className="flex items-start">
                    <div className={`w-14 h-14 bg-gradient-to-br ${info.color} rounded-full flex items-center justify-center mr-4 flex-shrink-0`}>
                      <info.icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-xl text-gray-800 mb-2">{info.title}</h3>
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-gray-600 leading-relaxed">{detail}</p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              {/* Social Media */}
              <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-6">
                <h3 className="font-bold text-xl text-gray-800 mb-4">Follow Us</h3>
                <p className="text-gray-600 mb-4">See our latest handmade creations on social media</p>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.link}
                      className={`w-12 h-12 bg-white rounded-full flex items-center justify-center hover:shadow-lg transition transform hover:scale-110 ${social.color}`}
                      title={social.name}
                    >
                      <social.icon className="w-6 h-6" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Visit Us</h2>
            <p className="text-gray-600 text-lg">Based in Ahmedabad — local pickups available on request</p>
          </div>

          <div className="bg-gradient-to-br from-gray-200 to-gray-300 rounded-3xl h-96 flex items-center justify-center shadow-xl">
            <div className="text-center text-gray-600">
              <MapPin className="w-16 h-16 mx-auto mb-4 text-rose-600" />
              <p className="text-lg font-semibold">Location</p>
              <p className="text-sm">Ahmedabad, Gujarat, India</p>
              <button className="mt-4 bg-rose-600 text-white px-6 py-2 rounded-full hover:bg-rose-700 transition">
                Get Directions
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Preview Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600 text-lg">Some quick answers for you</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition">
                <h3 className="font-bold text-lg text-gray-800 mb-2 flex items-start">
                  <span className="text-rose-600 mr-2">Q:</span>
                  {faq.q}
                </h3>
                <p className="text-gray-600 ml-6">{faq.a}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <a href="#faq" className="inline-flex items-center text-rose-600 font-bold hover:text-rose-700 transition text-lg">
              View All FAQs →
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="w-16 h-16 mx-auto mb-6 animate-pulse" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Still Have Questions?</h2>
          <p className="text-xl mb-8 leading-relaxed">
          I’ll personally reply to your messages and help you with custom ideas or orders.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-rose-600 px-8 py-4 rounded-full text-lg font-bold hover:shadow-2xl transition transform hover:scale-105">
            Call / WhatsApp
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white hover:text-rose-600 transition transform hover:scale-105">
            DM on Instagram
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}