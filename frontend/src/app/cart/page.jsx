"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  Minus, 
  Plus, 
  X, 
  Heart, 
  Shield, 
  Truck, 
  RotateCcw, 
  ShoppingBag,
  Star,
  Lock,
  CreditCard,
  Gift
} from 'lucide-react';
// import Header from '@/components/Header'; // Adjust import path as needed

export default function CartPage() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Pink Satin Ribbon Flowers",
      category: "Ribbon Flowers",
      price: 25.99,
      originalPrice: 29.99,
      quantity: 2,
      image: "/api/placeholder/150/150",
      color: "Pink",
      size: "Medium",
      inStock: true,
      stockCount: 8,
      rating: 4.8,
      reviews: 124
    },
    {
      id: 2,
      name: "Blue Mandala Wall Art",
      category: "Mandala",
      price: 45.00,
      originalPrice: 45.00,
      quantity: 1,
      image: "/api/placeholder/150/150",
      color: "Blue",
      size: "Large",
      inStock: true,
      stockCount: 3,
      rating: 4.9,
      reviews: 89
    },
    {
      id: 3,
      name: "Crochet Baby Blanket",
      category: "Crochet",
      price: 38.50,
      originalPrice: 42.00,
      quantity: 1,
      image: "/api/placeholder/150/150",
      color: "White",
      size: "Standard",
      inStock: true,
      stockCount: 12,
      rating: 4.7,
      reviews: 156
    }
  ]);
  
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(null);
  const [savedItems, setSavedItems] = useState([]);
  const [showPromoMessage, setShowPromoMessage] = useState(false);

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const savings = cartItems.reduce((sum, item) => sum + ((item.originalPrice - item.price) * item.quantity), 0);
  const shipping = subtotal >= 50 ? 0 : 8.99;
  const tax = subtotal * 0.08; // 8% tax
  const promoDiscount = promoApplied ? subtotal * 0.1 : 0; // 10% discount
  const total = subtotal + shipping + tax - promoDiscount;
  const freeShippingProgress = Math.min((subtotal / 50) * 100, 100);
  const needForFreeShipping = Math.max(50 - subtotal, 0);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity === 0) {
      removeItem(id);
      return;
    }
    setCartItems(prev => 
      prev.map(item => 
        item.id === id ? { ...item, quantity: Math.max(1, newQuantity) } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const saveForLater = (id) => {
    const item = cartItems.find(item => item.id === id);
    if (item) {
      setSavedItems(prev => [...prev, { ...item, quantity: 1 }]);
      removeItem(id);
    }
  };

  const moveToCart = (id) => {
    const item = savedItems.find(item => item.id === id);
    if (item) {
      setCartItems(prev => [...prev, item]);
      setSavedItems(prev => prev.filter(item => item.id !== id));
    }
  };

  const applyPromoCode = () => {
    const validCodes = ['WELCOME10', 'SAVE10', 'FIRST10'];
    if (validCodes.includes(promoCode.toUpperCase())) {
      setPromoApplied(promoCode.toUpperCase());
      setShowPromoMessage(true);
      setTimeout(() => setShowPromoMessage(false), 3000);
    } else {
      alert('Invalid promo code. Try: WELCOME10');
    }
  };

  const removePromoCode = () => {
    setPromoApplied(null);
    setPromoCode('');
  };

  // Recommended products
  const recommendedProducts = [
    {
      id: 101,
      name: "Rose Gold Ribbon Flowers",
      price: 22.99,
      image: "/api/placeholder/120/120",
      category: "Ribbon Flowers"
    },
    {
      id: 102,
      name: "Purple Mandala Set",
      price: 38.00,
      image: "/api/placeholder/120/120",
      category: "Mandala"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* <Header /> */}
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button & Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => router.back()}
            className="flex items-center text-gray-600 hover:text-rose-600 transition"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Continue Shopping
          </button>
          <h1 className="text-2xl font-bold text-gray-900">
            Shopping Cart ({cartItems.length} {cartItems.length === 1 ? 'item' : 'items'})
          </h1>
        </div>

        {cartItems.length === 0 ? (
          /* Empty Cart State */
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Add some beautiful handcrafted items to get started</p>
            <button
              onClick={() => router.push('/home')}
              className="bg-gradient-to-r from-rose-600 to-pink-600 text-white px-8 py-3 rounded-full hover:shadow-lg transition font-medium"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items Section */}
            <div className="lg:col-span-2 space-y-6">
              {/* Free Shipping Progress */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    <Truck className="w-5 h-5 text-rose-600 mr-2" />
                    <span className="font-medium text-gray-900">
                      {needForFreeShipping > 0 
                        ? `Add $${needForFreeShipping.toFixed(2)} more for free shipping!`
                        : '🎉 You qualify for free shipping!'
                      }
                    </span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-rose-600 to-pink-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${freeShippingProgress}%` }}
                  ></div>
                </div>
              </div>

              {/* Cart Items */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <h2 className="text-lg font-semibold text-gray-900">Items in your cart</h2>
                </div>
                <div className="divide-y divide-gray-200">
                  {cartItems.map((item) => (
                    <div key={item.id} className="p-6">
                      <div className="flex flex-col sm:flex-row gap-4">
                        {/* Product Image */}
                        <div className="flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-lg border border-gray-200"
                          />
                        </div>

                        {/* Product Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:justify-between">
                            <div className="flex-1">
                              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                                {item.name}
                              </h3>
                              <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                                <span className="px-2 py-1 bg-rose-50 text-rose-700 rounded-full text-xs font-medium">
                                  {item.category}
                                </span>
                                <span>Color: {item.color}</span>
                                <span>Size: {item.size}</span>
                              </div>
                              <div className="flex items-center gap-2 mb-2">
                                <div className="flex items-center">
                                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                  <span className="text-sm text-gray-600 ml-1">{item.rating}</span>
                                </div>
                                <span className="text-sm text-gray-500">({item.reviews} reviews)</span>
                              </div>
                              {item.stockCount <= 5 && (
                                <p className="text-sm text-orange-600 font-medium">
                                  Only {item.stockCount} left in stock
                                </p>
                              )}
                            </div>

                            {/* Price & Actions */}
                            <div className="flex flex-col items-end mt-4 sm:mt-0">
                              <div className="text-right mb-3">
                                <div className="flex items-center gap-2">
                                  <span className="text-xl font-bold text-gray-900">
                                    ${item.price}
                                  </span>
                                  {item.originalPrice > item.price && (
                                    <span className="text-sm text-gray-500 line-through">
                                      ${item.originalPrice}
                                    </span>
                                  )}
                                </div>
                                {item.originalPrice > item.price && (
                                  <span className="text-sm text-green-600 font-medium">
                                    Save ${(item.originalPrice - item.price).toFixed(2)}
                                  </span>
                                )}
                              </div>

                              {/* Quantity Controls */}
                              <div className="flex items-center gap-3 mb-3">
                                <div className="flex items-center border border-gray-300 rounded-lg">
                                  <button
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    className="p-2 hover:bg-gray-100 transition"
                                  >
                                    <Minus className="w-4 h-4" />
                                  </button>
                                  <span className="px-4 py-2 font-medium">{item.quantity}</span>
                                  <button
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    className="p-2 hover:bg-gray-100 transition"
                                  >
                                    <Plus className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>

                              {/* Action Buttons */}
                              <div className="flex gap-2">
                                <button
                                  onClick={() => saveForLater(item.id)}
                                  className="flex items-center px-3 py-1 text-sm text-gray-600 hover:text-rose-600 transition"
                                >
                                  <Heart className="w-4 h-4 mr-1" />
                                  Save for later
                                </button>
                                <button
                                  onClick={() => removeItem(item.id)}
                                  className="flex items-center px-3 py-1 text-sm text-gray-600 hover:text-red-600 transition"
                                >
                                  <X className="w-4 h-4 mr-1" />
                                  Remove
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Saved Items */}
              {savedItems.length > 0 && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                  <div className="p-6 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-900">Saved for later</h2>
                  </div>
                  <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {savedItems.map((item) => (
                      <div key={item.id} className="border border-gray-200 rounded-lg p-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-32 object-cover rounded-lg mb-3"
                        />
                        <h3 className="font-medium text-gray-900 mb-1">{item.name}</h3>
                        <p className="text-rose-600 font-semibold mb-3">${item.price}</p>
                        <button
                          onClick={() => moveToCart(item.id)}
                          className="w-full bg-rose-100 text-rose-700 py-2 rounded-lg hover:bg-rose-200 transition text-sm font-medium"
                        >
                          Move to cart
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Recommended Products */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">You might also like</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {recommendedProducts.map((product) => (
                    <div key={product.id} className="flex gap-4 p-4 border border-gray-200 rounded-lg hover:border-rose-200 transition">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900 mb-1">{product.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">{product.category}</p>
                        <p className="text-rose-600 font-semibold">${product.price}</p>
                      </div>
                      <button className="self-start bg-rose-600 text-white px-3 py-1 rounded-lg hover:bg-rose-700 transition text-sm font-medium">
                        Add
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Promo Code */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Promo Code</h3>
                  <div className="flex gap-2 mb-3">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Enter promo code"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none"
                    />
                    <button
                      onClick={applyPromoCode}
                      className="bg-rose-600 text-white px-6 py-2 rounded-lg hover:bg-rose-700 transition font-medium"
                    >
                      Apply
                    </button>
                  </div>
                  {promoApplied && (
                    <div className="flex items-center justify-between bg-green-50 text-green-700 px-3 py-2 rounded-lg text-sm">
                      <span>Code "{promoApplied}" applied</span>
                      <button onClick={removePromoCode} className="text-green-600 hover:text-green-800">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                  {showPromoMessage && (
                    <div className="text-green-600 text-sm mt-2">
                      🎉 Promo code applied! You saved 10%
                    </div>
                  )}
                </div>

                {/* Order Summary */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Order Summary</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal ({cartItems.length} items)</span>
                      <span className="font-medium">${subtotal.toFixed(2)}</span>
                    </div>
                    {savings > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>You saved</span>
                        <span>-${savings.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-gray-600">Shipping</span>
                      <span className={`font-medium ${shipping === 0 ? 'text-green-600' : ''}`}>
                        {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tax</span>
                      <span className="font-medium">${tax.toFixed(2)}</span>
                    </div>
                    {promoDiscount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Promo discount</span>
                        <span>-${promoDiscount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="border-t border-gray-200 pt-3">
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <button 
                    onClick={() => router.push('/checkout')}
                    className="w-full mt-6 bg-gradient-to-r from-rose-600 to-pink-600 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition duration-200 flex items-center justify-center"
                  >
                    <Lock className="w-5 h-5 mr-2" />
                    Secure Checkout
                  </button>

                  {/* Payment Methods */}
                  <div className="mt-4 text-center">
                    <p className="text-sm text-gray-600 mb-2">We accept</p>
                    <div className="flex justify-center gap-2">
                      <div className="bg-gray-100 rounded px-2 py-1 text-xs font-medium">VISA</div>
                      <div className="bg-gray-100 rounded px-2 py-1 text-xs font-medium">MASTERCARD</div>
                      <div className="bg-gray-100 rounded px-2 py-1 text-xs font-medium">PAYPAL</div>
                    </div>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <Shield className="w-5 h-5 text-green-600 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900 text-sm">Secure Shopping</p>
                        <p className="text-gray-600 text-xs">Your information is protected</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Truck className="w-5 h-5 text-blue-600 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900 text-sm">Fast & Free Shipping</p>
                        <p className="text-gray-600 text-xs">Free shipping on orders over $50</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <RotateCcw className="w-5 h-5 text-rose-600 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900 text-sm">Easy Returns</p>
                        <p className="text-gray-600 text-xs">30-day return policy</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Gift Options */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center mb-3">
                    <Gift className="w-5 h-5 text-rose-600 mr-2" />
                    <span className="font-medium text-gray-900">Gift Options</span>
                  </div>
                  <label className="flex items-center">
                    <input type="checkbox" className="text-rose-600 focus:ring-rose-500 rounded" />
                    <span className="ml-2 text-sm text-gray-700">This is a gift (+$2.99)</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
