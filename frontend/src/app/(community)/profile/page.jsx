"use client"

import { useState } from 'react';
import { 
  User, Package, Heart, MapPin, CreditCard, Bell, 
  Settings, LogOut, ChevronRight, Gift, Headphones,
  Star, Clock, Truck, Shield, Edit2
} from 'lucide-react';

export default function ProfilePage() {
  const [activeSection, setActiveSection] = useState('overview');

  const menuItems = [
    { id: 'overview', icon: User, label: 'Overview', count: null },
    { id: 'orders', icon: Package, label: 'Orders', count: 8 },
    { id: 'wishlist', icon: Heart, label: 'Wishlist', count: 12 },
    { id: 'addresses', icon: MapPin, label: 'Addresses', count: 2 },
    { id: 'payments', icon: CreditCard, label: 'Payment Methods', count: null },
    { id: 'notifications', icon: Bell, label: 'Notifications', count: 3 },
    { id: 'coupons', icon: Gift, label: 'Coupons', count: 5 },
    { id: 'support', icon: Headphones, label: 'Customer Support', count: null },
    { id: 'settings', icon: Settings, label: 'Settings', count: null },
  ];

  const recentOrders = [
    {
      id: 'ORD001',
      product: 'Sunset Mandala Art',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=100&h=100&fit=crop',
      price: 45.99,
      status: 'Delivered',
      date: 'Oct 1, 2025',
      statusColor: 'green'
    },
    {
      id: 'ORD002',
      product: 'Cozy Crochet Blanket',
      image: 'https://images.unsplash.com/photo-1584476498754-59d839d79b67?w=100&h=100&fit=crop',
      price: 89.99,
      status: 'In Transit',
      date: 'Oct 4, 2025',
      statusColor: 'blue'
    },
    {
      id: 'ORD003',
      product: 'Amigurumi Bear Set',
      image: 'https://images.unsplash.com/photo-1587334207828-75c0ea96a3b9?w=100&h=100&fit=crop',
      price: 34.99,
      status: 'Processing',
      date: 'Oct 5, 2025',
      statusColor: 'yellow'
    },
  ];

  const addresses = [
    {
      id: 1,
      type: 'Home',
      name: 'John Doe',
      address: '123 Main Street, Apartment 4B',
      city: 'Ahmedabad',
      state: 'Gujarat',
      pincode: '380001',
      phone: '+91 98765 43210',
      isDefault: true
    },
    {
      id: 2,
      type: 'Work',
      name: 'John Doe',
      address: '456 Business Park, Floor 3',
      city: 'Ahmedabad',
      state: 'Gujarat',
      pincode: '380015',
      phone: '+91 98765 43210',
      isDefault: false
    }
  ];

  const paymentMethods = [
    { id: 1, type: 'card', last4: '4242', brand: 'Visa', expiry: '12/26' },
    { id: 2, type: 'card', last4: '8888', brand: 'Mastercard', expiry: '08/25' },
    { id: 3, type: 'upi', id: 'john@paytm', brand: 'UPI' },
  ];

  const coupons = [
    { code: 'FIRST50', discount: '50% OFF', desc: 'First purchase discount', expiry: 'Oct 31, 2025', minOrder: 500 },
    { code: 'SAVE100', discount: '₹100 OFF', desc: 'On orders above ₹1000', expiry: 'Nov 15, 2025', minOrder: 1000 },
    { code: 'FESTIVE20', discount: '20% OFF', desc: 'Festival season sale', expiry: 'Oct 20, 2025', minOrder: 750 },
  ];

  const renderContent = () => {
    switch(activeSection) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Profile Card */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Profile Details</h2>
                <button className="flex items-center gap-2 text-rose-600 hover:text-rose-700 font-medium">
                  <Edit2 className="w-4 h-4" />
                  Edit
                </button>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-24 h-24 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                  JD
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">John Doe</h3>
                  <p className="text-gray-600 mb-3">john.doe@example.com</p>
                  <p className="text-gray-600 mb-4">+91 98765 43210</p>
                  <div className="flex gap-3">
                    <span className="bg-rose-100 text-rose-700 px-3 py-1 rounded-full text-sm font-medium">
                      Premium Member
                    </span>
                    <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                      <Star className="w-3 h-3 fill-amber-700" />
                      Gold Tier
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
                <Package className="w-8 h-8 mb-3 opacity-80" />
                <p className="text-3xl font-bold mb-1">8</p>
                <p className="text-blue-100">Total Orders</p>
              </div>
              <div className="bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl p-6 text-white">
                <Heart className="w-8 h-8 mb-3 opacity-80" />
                <p className="text-3xl font-bold mb-1">12</p>
                <p className="text-rose-100">Wishlist Items</p>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white">
                <Gift className="w-8 h-8 mb-3 opacity-80" />
                <p className="text-3xl font-bold mb-1">5</p>
                <p className="text-green-100">Active Coupons</p>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white">
                <Star className="w-8 h-8 mb-3 opacity-80 fill-white" />
                <p className="text-3xl font-bold mb-1">850</p>
                <p className="text-purple-100">Reward Points</p>
              </div>
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-800">Recent Orders</h3>
                <button className="text-rose-600 hover:text-rose-700 font-medium text-sm">View All</button>
              </div>
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl hover:border-rose-200 hover:shadow-md transition">
                    <img src={order.image} alt={order.product} className="w-16 h-16 object-cover rounded-lg" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800">{order.product}</h4>
                      <p className="text-sm text-gray-500">{order.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-800">${order.price}</p>
                      <span className={`text-sm px-3 py-1 rounded-full ${
                        order.statusColor === 'green' ? 'bg-green-100 text-green-700' :
                        order.statusColor === 'blue' ? 'bg-blue-100 text-blue-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'orders':
        return (
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">My Orders</h2>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition">
                  <div className="flex items-start gap-4">
                    <img src={order.image} alt={order.product} className="w-20 h-20 object-cover rounded-lg" />
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-bold text-gray-800 text-lg">{order.product}</h3>
                          <p className="text-sm text-gray-500">Order ID: {order.id}</p>
                        </div>
                        <span className={`px-4 py-2 rounded-full font-medium ${
                          order.statusColor === 'green' ? 'bg-green-100 text-green-700' :
                          order.statusColor === 'blue' ? 'bg-blue-100 text-blue-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-6 text-sm text-gray-600 mb-4">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {order.date}
                        </span>
                        <span className="font-bold text-gray-800 text-lg">${order.price}</span>
                      </div>
                      <div className="flex gap-3">
                        <button className="px-4 py-2 border border-rose-600 text-rose-600 rounded-lg hover:bg-rose-50 transition font-medium">
                          Track Order
                        </button>
                        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium">
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'addresses':
        return (
          <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Saved Addresses</h2>
              <button className="bg-rose-600 text-white px-4 py-2 rounded-lg hover:bg-rose-700 transition font-medium">
                + Add New Address
              </button>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {addresses.map((addr) => (
                <div key={addr.id} className="border border-gray-200 rounded-xl p-5 hover:border-rose-300 hover:shadow-md transition relative">
                  {addr.isDefault && (
                    <span className="absolute top-3 right-3 bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-medium">
                      Default
                    </span>
                  )}
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-5 h-5 text-rose-600" />
                    <span className="font-bold text-gray-800">{addr.type}</span>
                  </div>
                  <p className="font-semibold text-gray-800 mb-1">{addr.name}</p>
                  <p className="text-gray-600 text-sm mb-1">{addr.address}</p>
                  <p className="text-gray-600 text-sm mb-1">{addr.city}, {addr.state} - {addr.pincode}</p>
                  <p className="text-gray-600 text-sm mb-4">{addr.phone}</p>
                  <div className="flex gap-3">
                    <button className="text-rose-600 hover:text-rose-700 font-medium text-sm">Edit</button>
                    <button className="text-gray-600 hover:text-gray-700 font-medium text-sm">Remove</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'payments':
        return (
          <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Payment Methods</h2>
              <button className="bg-rose-600 text-white px-4 py-2 rounded-lg hover:bg-rose-700 transition font-medium">
                + Add New
              </button>
            </div>
            <div className="space-y-4">
              {paymentMethods.map((method) => (
                <div key={method.id} className="border border-gray-200 rounded-xl p-5 flex items-center justify-between hover:border-rose-300 hover:shadow-md transition">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <CreditCard className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">{method.brand}</p>
                      {method.type === 'card' ? (
                        <p className="text-gray-600 text-sm">•••• •••• •••• {method.last4}</p>
                      ) : (
                        <p className="text-gray-600 text-sm">{method.id}</p>
                      )}
                      {method.expiry && (
                        <p className="text-gray-500 text-xs">Expires {method.expiry}</p>
                      )}
                    </div>
                  </div>
                  <button className="text-gray-600 hover:text-rose-600">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'coupons':
        return (
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Available Coupons</h2>
            <div className="space-y-4">
              {coupons.map((coupon, idx) => (
                <div key={idx} className="border-2 border-dashed border-rose-300 rounded-xl p-5 bg-rose-50 hover:shadow-lg transition">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="bg-rose-600 text-white px-4 py-1 rounded-full font-bold text-lg">
                          {coupon.code}
                        </span>
                        <span className="text-rose-700 font-bold text-xl">{coupon.discount}</span>
                      </div>
                      <p className="text-gray-700 mb-2">{coupon.desc}</p>
                      <p className="text-sm text-gray-500">Min. order: ₹{coupon.minOrder}</p>
                      <p className="text-sm text-gray-500">Valid till {coupon.expiry}</p>
                    </div>
                    <button className="bg-rose-600 text-white px-6 py-2 rounded-lg hover:bg-rose-700 transition font-medium">
                      Apply
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return (
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">{menuItems.find(m => m.id === activeSection)?.label}</h2>
            <p className="text-gray-600">Content for this section coming soon...</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <div className="lg:w-80 space-y-4">
            <div className="bg-white rounded-2xl shadow-md p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  JD
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">Hello,</h3>
                  <p className="text-gray-600">John Doe</p>
                </div>
              </div>

              <nav className="space-y-1">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition ${
                      activeSection === item.id
                        ? 'bg-rose-50 text-rose-600 font-medium'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </div>
                    {item.count && (
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        activeSection === item.id
                          ? 'bg-rose-600 text-white'
                          : 'bg-gray-200 text-gray-600'
                      }`}>
                        {item.count}
                      </span>
                    )}
                  </button>
                ))}
              </nav>

              <button className="w-full flex items-center gap-3 px-4 py-3 mt-4 text-red-600 hover:bg-red-50 rounded-xl transition font-medium">
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            </div>

            {/* Info Cards */}
            <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-6 text-white">
              <Shield className="w-10 h-10 mb-3 opacity-80" />
              <h4 className="font-bold text-lg mb-2">100% Secure</h4>
              <p className="text-purple-100 text-sm">Your data is safe with us</p>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
}