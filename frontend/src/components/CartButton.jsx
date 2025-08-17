import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartButton = ({ onClick }) => {
  const { totalItems, totalPrice } = useCart();

  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white p-4 rounded-full shadow-2xl hover:shadow-orange-500/25 transition-all duration-300 hover:scale-110 group"
    >
      <div className="relative">
        <ShoppingCart className="w-6 h-6" />
        
        {/* Item Count Badge */}
        {totalItems > 0 && (
          <div className="absolute -top-3 -right-3 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
            {totalItems > 99 ? '99+' : totalItems}
          </div>
        )}
      </div>
      
      {/* Cart Total - Shows on Hover */}
      {totalItems > 0 && (
        <div className="absolute right-full bottom-1/2 transform translate-y-1/2 mr-3 bg-black text-white px-3 py-2 rounded-lg text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
          ${totalPrice.toFixed(2)}
          <div className="absolute left-full top-1/2 transform -translate-y-1/2 w-0 h-0 border-l-4 border-l-black border-t-4 border-t-transparent border-b-4 border-b-transparent"></div>
        </div>
      )}
    </button>
  );
};

export default CartButton;