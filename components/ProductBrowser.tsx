"use client";
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Filter, X, Heart, Star } from 'lucide-react';
import { addToCart } from '@/store/slices/cartSlice';
import AuthModal from './AuthModal';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  description: string;
}

interface Category {
  id: string;
  name: string;
  count: number;
}

interface ProductBrowserProps {
  products: Product[];
  categories: Category[];
}

const ProductBrowser = ({ products, categories }: ProductBrowserProps) => {
  const dispatch = useDispatch();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const maxPrice = Math.max(10000, ...products.map(p => p.price));
  const [priceRange, setPriceRange] = useState([0, maxPrice]);

  React.useEffect(() => {
    setPriceRange(prev => maxPrice > prev[1] ? [prev[0], maxPrice] : prev);
  }, [maxPrice]);

  const filteredProducts = products.filter(product => {
    const categoryMatch = selectedCategory === 'all' || product.category === selectedCategory;
    const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];
    return categoryMatch && priceMatch;
  });

  return (
    <div className="flex gap-6">
      {/* Sidebar Filter */}
      <aside className={`${isSidebarOpen ? 'block' : 'hidden'} lg:block w-full lg:w-64 flex-shrink-0`}>
        <div className="bg-custom-white rounded-xl shadow-sm p-6 sticky top-28">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold flex items-center gap-2 text-custom-black">
              <Filter className="w-5 h-5" />
              Filters
            </h2>
            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-custom-dark">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Categories */}
          <div className="mb-6">
            <h3 className="font-semibold mb-3 text-custom-black">Categories</h3>
            <div className="space-y-2">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-all ${selectedCategory === cat.id
                      ? 'bg-custom-black text-custom-white'
                      : 'bg-custom-light text-custom-dark'
                    }`}
                >
                  <div className="flex justify-between items-center">
                    <span>{cat.name}</span>
                    <span className="text-sm opacity-75">({cat.count})</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <h3 className="font-semibold mb-3 text-custom-black">Price Range</h3>
            <div className="space-y-3">
              <input
                type="range"
                min="0"
                max={maxPrice}
                value={priceRange[1]}
                onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                className="w-full accent-custom-black"
              />
              <div className="flex justify-between text-sm text-custom-dark">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}</span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Products Grid */}
      <main className="flex-1">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold" style={{ color: '#263238' }}>
            {selectedCategory === 'all' ? 'All Products' : categories.find(c => c.id === selectedCategory)?.name}
            <span className="text-lg font-normal ml-2" style={{ color: '#455A64' }}>
              ({JSON.stringify(filteredProducts.length)} items)
            </span>
          </h1>
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-lg text-white"
            style={{ backgroundColor: '#263238' }}
          >
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-all duration-300 group" style={{ backgroundColor: '#FFFFFF' }}>
              <div className="relative h-56 bg-[#F7F7F7] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                <button className="absolute top-4 right-4 p-2 rounded-full bg-white shadow-md opacity-0 group-hover:opacity-100 transition-all">
                  <Heart className="w-5 h-5 text-[#455A64]" />
                </button>
              </div>

              <div className="p-5">
                <h3 className="font-bold text-lg mb-2 line-clamp-1" style={{ color: '#263238' }}>
                  {product.name}
                </h3>

                <p className="text-sm mb-3 line-clamp-2" style={{ color: '#455A64' }}>
                  {product.description}
                </p>

                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4"
                      fill={i < Math.floor(product.rating) ? '#263238' : 'none'}
                      style={{ color: '#263238' }}
                    />
                  ))}
                  <span className="text-sm ml-1" style={{ color: '#455A64' }}>
                    ({product.rating})
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold" style={{ color: '#263238' }}>
                    ${product.price}
                  </span>
                  <button
                    onClick={() => dispatch(addToCart({
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      image: product.image
                    }))}
                    className="px-6 py-2 rounded-lg text-white font-medium hover:opacity-90 transition-all"
                    style={{ backgroundColor: '#263238' }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>
  );
};

export default ProductBrowser;
