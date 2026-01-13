"use client";

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/store';
import { fetchCategories } from '@/store/slices/categorySlice';
import { fetchProducts } from '@/store/slices/productSlice';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductBrowser from '../components/ProductBrowser';

const HomePage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { categories: fetchedCategories } = useSelector((state: RootState) => state.categories);
  const { products: fetchedProducts } = useSelector((state: RootState) => state.products);

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchProducts());
  }, [dispatch]);

  // Combine and format categories
  const categories = [
    { id: 'all', name: 'All Products', count: fetchedProducts.length },
    ...fetchedCategories.map(cat => ({
      id: cat.id,
      name: cat.name,
      count: fetchedProducts.filter(p => p.categoryId === cat.id).length
    })).sort((a, b) => b.count - a.count)
  ];

  // Map backend products to UI format
  const products = fetchedProducts.map(p => ({
    id: p.id,
    name: p.name,
    price: p.price,
    category: p.categoryId,
    // Add view-specific fields that aren't in backend yet
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80', 
    rating: (Math.random() * 2 + 3).toFixed(1) as unknown as number, // Random rating 3.0-5.0
    description: p.description
  }));
  console.log('products Products:', products);

  return (
    <div className="min-h-screen bg-custom-light">
      <Header />
      
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProductBrowser products={!fetchedProducts.length ? [] : products} categories={categories} />
      </div>

      <Footer />
    </div>
  );
};

export default HomePage;
