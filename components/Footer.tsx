import React from 'react';

const Footer = () => {
  return (
    <footer className="mt-20 text-white bg-custom-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-xl font-bold text-custom-black">E</span>
              </div>
              <span className="text-xl font-bold">ShopHub</span>
            </div>
            <p className="text-sm opacity-80">Your one-stop destination for quality products and amazing deals.</p>
          </div>

          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm opacity-80">
              <li><a href="#" className="hover:opacity-100 transition-all">About Us</a></li>
              <li><a href="#" className="hover:opacity-100 transition-all">Contact</a></li>
              <li><a href="#" className="hover:opacity-100 transition-all">Careers</a></li>
              <li><a href="#" className="hover:opacity-100 transition-all">Blog</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Customer Service</h3>
            <ul className="space-y-2 text-sm opacity-80">
              <li><a href="#" className="hover:opacity-100 transition-all">Help Center</a></li>
              <li><a href="#" className="hover:opacity-100 transition-all">Track Order</a></li>
              <li><a href="#" className="hover:opacity-100 transition-all">Returns</a></li>
              <li><a href="#" className="hover:opacity-100 transition-all">Shipping Info</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Newsletter</h3>
            <p className="text-sm opacity-80 mb-4">Subscribe to get special offers and updates.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 rounded-lg text-black focus:outline-none bg-custom-light"
              />
              <button className="px-4 py-2 rounded-lg font-medium" style={{ backgroundColor: '#455A64' }}>
                Subscribe bg-custom-dark"
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white border-opacity-20 mt-8 pt-8 text-center text-sm opacity-80">
          <p>&copy; 2026 ShopHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
