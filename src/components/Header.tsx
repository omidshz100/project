import React from 'react';
import { ShoppingCart, Leaf } from 'lucide-react';
import { CartItem } from '../types';

interface HeaderProps {
  cartItems: CartItem[];
  onCartClick: () => void;
}

export function Header({ cartItems, onCartClick }: HeaderProps) {
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity + item.freeQuantity, 0);
  const totalValue = cartItems.reduce((sum, item) => sum + item.totalPrice, 0);

  const formatQuantity = (qty: number) => {
    if (qty < 1) {
      return `${Math.round(qty * 1000)}g`;
    }
    return `${qty.toFixed(1)}kg`;
  };
  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Leaf className="h-8 w-8 text-green-600" />
            <h1 className="text-2xl font-bold text-gray-900">FreshMarket</h1>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-700 hover:text-green-600 transition-colors">Home</a>
            <a href="#" className="text-gray-700 hover:text-green-600 transition-colors">Fruits</a>
            <a href="#" className="text-gray-700 hover:text-green-600 transition-colors">Vegetables</a>
            <a href="#" className="text-gray-700 hover:text-green-600 transition-colors">About</a>
          </nav>
          
          <button
            onClick={onCartClick}
            className="relative bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
          >
            <ShoppingCart className="h-5 w-5" />
            <span className="hidden sm:inline">Cart</span>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center">
                {Math.round(totalItems * 10) / 10}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}