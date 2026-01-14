"use client";
import React from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { removeFromCart, updateQuantity, toggleCart, selectCartItems, selectCartTotal } from '@/store/slices/cartSlice';

const CartDrawer = () => {
  const dispatch = useDispatch();
  const isOpen = useSelector((state: RootState) => state.cart.isOpen);
  const items = useSelector((state: RootState) => state.cart.items);
  const total = useSelector((state: RootState) => state.cart.items.reduce((total, item) => total + item.price * item.quantity, 0));

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50 transition-opacity" onClick={() => dispatch(toggleCart())} />
      
      <div className="absolute inset-y-0 right-0 max-w-md w-full flex">
        <div className="flex-1 flex flex-col bg-white shadow-xl transform transition-transform">
          
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-6 bg-custom-white border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900 flex items-center">
              <ShoppingBag className="w-5 h-5 mr-2" />
              Your Cart ({items.length})
            </h2>
            <button
              onClick={() => dispatch(toggleCart())}
              className="text-gray-400 hover:text-gray-500"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4">
                <ShoppingBag className="w-16 h-16 opacity-20" />
                <p>Your cart is empty</p>
                <button 
                  onClick={() => dispatch(toggleCart())}
                  className="text-custom-black font-semibold hover:underline"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 p-4 bg-gray-50 rounded-xl">
                    {/* Image placeholder since Product interface might vary on image support. 
                        Assuming item.image might exist if passed from ProductBrowser 
                        but relying on 'Product' type from slice which aligns with backend.
                        If image is not in backend type, we use a placeholder or check if it was spread.
                    */}
                    <div className="w-20 h-20 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">
                       {(item as any).image ? (
                          <img src={(item as any).image} alt={item.name} className="w-full h-full object-cover" />
                       ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400">No Img</div>
                       )}
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                       <div className="flex justify-between items-start">
                          <h3 className="text-sm font-medium text-gray-900 line-clamp-2">{item.name}</h3>
                          <button 
                            onClick={() => dispatch(removeFromCart(item.id))}
                            className="text-gray-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                       </div>
                       
                       <p className="text-sm text-gray-500">${item.price}</p>

                       <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center space-x-2 bg-white rounded-lg border border-gray-200 p-1">
                             <button 
                               onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                               className="p-1 hover:bg-gray-100 rounded"
                               disabled={item.quantity <= 1}
                             >
                               <Minus className="w-3 h-3" />
                             </button>
                             <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                             <button 
                               onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                               className="p-1 hover:bg-gray-100 rounded"
                             >
                               <Plus className="w-3 h-3" />
                             </button>
                          </div>
                          <p className="font-medium text-gray-900">
                             ${(item.price * item.quantity).toFixed(2)}
                          </p>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-gray-200 p-6 bg-custom-white space-y-4">
              <div className="flex justify-between text-base font-medium text-gray-900">
                <p>Subtotal</p>
                <p>${total.toFixed(2)}</p>
              </div>
              <p className="text-sm text-gray-500">Shipping and taxes calculated at checkout.</p>
              <button
                className="w-full flex justify-center items-center px-6 py-3 border border-transparent rounded-xl shadow-sm text-base font-medium text-white bg-custom-black hover:bg-opacity-90 transition-all"
              >
                Checkout
              </button>
              <button
                onClick={() => dispatch(toggleCart())}
                className="w-full flex justify-center items-center px-6 py-2 text-sm font-medium text-gray-600 hover:text-gray-900"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
