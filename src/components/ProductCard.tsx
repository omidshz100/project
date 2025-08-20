import React from 'react';
import { Plus, Minus, ShoppingCart, Gift, Percent } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  quantity: number;
  onQuantityChange: (productId: string, quantity: number) => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductCard({ product, quantity, onQuantityChange, onAddToCart }: ProductCardProps) {
  const handleQuantityChange = (newQuantity: number) => {
    onQuantityChange(product.id, Math.max(0, Math.round(newQuantity * 1000) / 1000));
  };

  const handleAddToCart = () => {
    if (quantity > 0) {
      onAddToCart(product, quantity);
      onQuantityChange(product.id, 0);
    }
  };

  const formatQuantity = (qty: number) => {
    if (qty < 1) {
      return `${Math.round(qty * 1000)}g`;
    }
    return `${qty}kg`;
  };
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.promotion && (
          <div className="absolute top-3 right-3">
            {product.promotion.type === 'buy_x_get_y' ? (
              <div className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center">
                <Gift className="h-3 w-3 mr-1" />
                FREE
              </div>
            ) : (
              <div className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center">
                <Percent className="h-3 w-3 mr-1" />
                SAVE
              </div>
            )}
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-3">{product.description}</p>

        {product.promotion && (
          <div className="mb-3 p-2 bg-green-50 rounded-lg border border-green-200">
            <p className="text-green-700 text-sm font-medium">
              🎉 {product.promotion.description}
            </p>
          </div>
        )}

        <div className="flex items-center justify-between mb-4">
          <div className="text-2xl font-bold text-green-600">
            ${product.price.toFixed(2)}<span className="text-sm text-gray-500">/kg</span>
          </div>
        </div>

        {/* Row: Quantity selector + Add to Cart button */}
        <div className="flex items-center w-full gap-3 mt-2">
          <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1 flex-shrink-0">
            <button
              onClick={() => handleQuantityChange(quantity - 1)}
              className="p-1 hover:bg-gray-200 rounded transition-colors"
              disabled={quantity <= 0}
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="mx-3 font-medium min-w-[3rem] text-center text-sm">
              {formatQuantity(quantity)}
            </span>
            <button
              onClick={() => handleQuantityChange(quantity + 0.25)}
              className="p-1 hover:bg-gray-200 rounded transition-colors"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <button
            onClick={handleAddToCart}
            disabled={quantity <= 0 || !product.inStock}
            className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2 min-w-0"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="truncate">{quantity > 0 ? `Add ${formatQuantity(quantity)} to Cart` : 'Add to Cart'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}