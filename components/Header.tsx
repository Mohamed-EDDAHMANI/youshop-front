"use client";
import React, { useState } from 'react';
import { ShoppingCart, Search, Globe, MapPin, Menu, User, LogOut } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { logout } from '@/store/slices/authSlice';
import { selectCartCount, toggleCart } from '@/store/slices/cartSlice';
import AuthModal from './AuthModal';

const Header = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  
  const { user } = useSelector((state: RootState) => state.auth);
  const cartCount = useSelector((state: RootState) => selectCartCount(state));
  console.log(user);
  const dispatch = useDispatch();

  const openAuth = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };
  return (
    <header className="bg-custom-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl bg-custom-black">
              <span className="text-white font-bold">Y</span>
            </div>
            <span className="text-2xl font-bold text-custom-black">YouShop</span>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <div className="w-full relative">
              <input
                type="text"
                placeholder="Search for products..."
                className="w-full px-4 py-3 pr-12 rounded-lg border-2 border-custom-gray bg-custom-light focus:outline-none focus:border-opacity-50 transition-all"
              />
              <Search className="absolute right-4 top-3.5 w-5 h-5 text-custom-dark" />
            </div>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-4">
            <button className="hidden md:flex items-center space-x-1 px-3 py-2 rounded-lg hover:bg-opacity-10 transition-all text-custom-dark">
              <MapPin className="w-5 h-5" />
              <span className="text-sm">Location</span>
            </button>
            
            <button className="hidden md:flex items-center space-x-1 px-3 py-2 rounded-lg hover:bg-opacity-10 transition-all text-custom-dark">
              <Globe className="w-5 h-5" />
              <span className="text-sm">EN</span>
            </button>

            <button 
              onClick={() => dispatch(toggleCart())}
              className="relative p-2 rounded-lg hover:bg-opacity-10 transition-all text-custom-dark"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs text-white flex items-center justify-center bg-custom-black">{cartCount}</span>
              )}
            </button>

            <div className="hidden md:flex items-center space-x-3">
              {user ? (
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg">
                    <User className="w-5 h-5 text-custom-black" />
                    <span className="font-medium text-custom-black">{user.name || user.email}</span>
                  </div>
                  <button 
                    onClick={() => dispatch(logout())}
                    className="p-2 text-custom-dark hover:bg-gray-100 rounded-lg transition-colors"
                    title="Logout"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <>
                  <button 
                    onClick={() => openAuth('login')}
                    className="px-6 py-2 rounded-lg font-medium transition-all hover:opacity-80 text-custom-dark border-2 border-custom-dark"
                  >
                    Login
                  </button>
                  <button 
                    onClick={() => openAuth('register')}
                    className="px-6 py-2 rounded-lg font-medium text-white transition-all hover:opacity-90 bg-custom-black"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>

            <button className="md:hidden p-2 text-custom-dark">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full px-4 py-2 pr-10 rounded-lg border-2 border-custom-gray bg-custom-light focus:outline-none"
            />
            <Search className="absolute right-3 top-2.5 w-5 h-5 text-custom-dark" />
          </div>
        </div>
      </div>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)}
        initialMode={authMode}
      />
    </header>
  );
};

export default Header;