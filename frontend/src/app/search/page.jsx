"use client"

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, X, Filter, ArrowLeft, Grid, List, SlidersHorizontal } from 'lucide-react';
// import Header from '@/components/Header'; // Adjust import path as needed

export default function SearchPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [selectedFilters, setSelectedFilters] = useState({
    category: '',
    priceRange: '',
    color: '',
    availability: ''
  });

  // Get initial query from URL params
  useEffect(() => {
    const query = searchParams.get('q') || '';
    setSearchQuery(query);
  }, [searchParams]);

  // Mock search results - replace with your actual data
  const mockResults = [
    {
      id: 1,
      name: "Pink Satin Ribbon Flowers",
      category: "Ribbon Flowers",
      price: "$25.99",
      image: "/api/placeholder/300/300",
      rating: 4.8,
      reviews: 124
    },
    {
      id: 2,
      name: "Mandala Wall Art - Blue",
      category: "Mandala",
      price: "$45.00",
      image: "/api/placeholder/300/300",
      rating: 4.9,
      reviews: 89
    },
    {
      id: 3,
      name: "Crochet Baby Blanket",
      category: "Crochet",
      price: "$38.50",
      image: "/api/placeholder/300/300",
      rating: 4.7,
      reviews: 156
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Update URL with search query
      const newUrl = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
      router.push(newUrl);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    router.push('/search');
  };

  const handleFilterChange = (filterType, value) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearFilters = () => {
    setSelectedFilters({
      category: '',
      priceRange: '',
      color: '',
      availability: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* <Header /> */}
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center text-gray-600 hover:text-rose-600 transition mb-6"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </button>

        {/* Search Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Search kriPetals</h1>
          
          {/* Search Form */}
          <form onSubmit={handleSearch} className="mb-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products, categories..."
                className="w-full pl-12 pr-12 py-4 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition"
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full transition"
                >
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              )}
            </div>
          </form>

          {/* Search Stats */}
          {searchQuery && (
            <div className="text-sm text-gray-600">
              Found <span className="font-semibold text-gray-900">3 results</span> for "{searchQuery}"
            </div>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
                <button
                  onClick={clearFilters}
                  className="text-sm text-rose-600 hover:text-rose-700 transition"
                >
                  Clear All
                </button>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3">Category</h3>
                <div className="space-y-2">
                  {['Ribbon Flowers', 'Mandala', 'Crochet'].map((category) => (
                    <label key={category} className="flex items-center">
                      <input
                        type="radio"
                        name="category"
                        value={category}
                        checked={selectedFilters.category === category}
                        onChange={(e) => handleFilterChange('category', e.target.value)}
                        className="text-rose-600 focus:ring-rose-500"
                      />
                      <span className="ml-2 text-sm text-gray-600">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3">Price Range</h3>
                <div className="space-y-2">
                  {['Under $25', '$25 - $50', '$50 - $100', 'Over $100'].map((range) => (
                    <label key={range} className="flex items-center">
                      <input
                        type="radio"
                        name="priceRange"
                        value={range}
                        checked={selectedFilters.priceRange === range}
                        onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                        className="text-rose-600 focus:ring-rose-500"
                      />
                      <span className="ml-2 text-sm text-gray-600">{range}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Availability Filter */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3">Availability</h3>
                <div className="space-y-2">
                  {['In Stock', 'Pre-order', 'Custom Made'].map((availability) => (
                    <label key={availability} className="flex items-center">
                      <input
                        type="checkbox"
                        value={availability}
                        checked={selectedFilters.availability.includes(availability)}
                        onChange={(e) => {
                          const current = selectedFilters.availability.split(',').filter(Boolean);
                          if (e.target.checked) {
                            current.push(availability);
                          } else {
                            const index = current.indexOf(availability);
                            if (index > -1) current.splice(index, 1);
                          }
                          handleFilterChange('availability', current.join(','));
                        }}
                        className="text-rose-600 focus:ring-rose-500 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-600">{availability}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:w-3/4">
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition ${
                    viewMode === 'grid' 
                      ? 'bg-rose-100 text-rose-600' 
                      : 'bg-white text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition ${
                    viewMode === 'list' 
                      ? 'bg-rose-100 text-rose-600' 
                      : 'bg-white text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <List className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setIsFilterOpen(!isFilterOpen)}
                  className="lg:hidden p-2 bg-white text-gray-600 hover:bg-gray-100 rounded-lg transition"
                >
                  <SlidersHorizontal className="w-5 h-5" />
                </button>
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none"
              >
                <option value="relevance">Sort by Relevance</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Customer Rating</option>
                <option value="newest">Newest First</option>
              </select>
            </div>

            {/* Results Grid */}
            {searchQuery ? (
              <div className={`grid gap-6 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
                  : 'grid-cols-1'
              }`}>
                {mockResults.map((product) => (
                  <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition group">
                    <div className="aspect-square bg-gray-100 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <span className="text-xs text-rose-600 font-medium bg-rose-50 px-2 py-1 rounded-full">
                        {product.category}
                      </span>
                      <h3 className="text-lg font-semibold text-gray-900 mt-2 mb-1">
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex items-center">
                          <span className="text-yellow-400">★</span>
                          <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
                        </div>
                        <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-bold text-gray-900">{product.price}</span>
                        <button className="bg-gradient-to-r from-rose-600 to-pink-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition font-medium">
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Start your search</h3>
                <p className="text-gray-600 mb-6">Enter a search term above to find products</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {['Ribbon Flowers', 'Mandala Art', 'Crochet Items', 'Wedding Decor'].map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => setSearchQuery(suggestion)}
                      className="px-4 py-2 bg-rose-50 text-rose-700 rounded-full text-sm hover:bg-rose-100 transition"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
