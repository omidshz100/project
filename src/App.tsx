import React, { useState, useMemo } from 'react';
import N8nTestButton from './N8nTestButton';
import { CheckoutModal } from './components/CheckoutModal';
import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { Cart } from './components/Cart';
import { CategoryFilter } from './components/CategoryFilter';
import { products } from './data/products';
import { CartItem, Product } from './types';
import { calculateCartItem } from './utils/cartUtils';
import { useCartAbandonment } from './hooks/useCartAbandonment';

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'fruits' | 'vegetables'>('all');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [customerEmail, setCustomerEmail] = useState<string>('');

  // Track cart abandonment
  useCartAbandonment({ cartItems, customerEmail });

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') return products;
    return products.filter(product => product.category === selectedCategory);
  }, [selectedCategory]);

  const handleQuantityChange = (productId: string, quantity: number) => {
    setQuantities(prev => ({
      ...prev,
      [productId]: quantity
    }));
  };

  const handleAddToCart = (product: Product, quantity: number) => {
    const newCartItem = calculateCartItem(product, quantity);
    
    setCartItems(prev => {
      const existingItemIndex = prev.findIndex(item => item.product.id === product.id);
      
      if (existingItemIndex >= 0) {
        const updatedItems = [...prev];
        const existingItem = updatedItems[existingItemIndex];
        const updatedQuantity = existingItem.quantity + quantity;
        updatedItems[existingItemIndex] = calculateCartItem(product, updatedQuantity);
        return updatedItems;
      } else {
        return [...prev, newCartItem];
      }
    });
  };

  const handleUpdateCartQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }

    setCartItems(prev =>
      prev.map(item => {
        if (item.product.id === productId) {
          return calculateCartItem(item.product, newQuantity);
        }
        return item;
      })
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleOrderComplete = () => {
    setCartItems([]);
    setQuantities({});
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header cartItems={cartItems} onCartClick={() => setIsCartOpen(true)} />
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Fresh Produce Delivered to Your Door</h2>
          <p className="text-xl text-green-100 mb-8">
            Premium quality fruits and vegetables with amazing bulk deals and promotions
          </p>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold mb-4">🎉 Current Promotions</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-white/10 rounded-lg p-3">
                <strong>Buy 3kg Apples, Get 1kg FREE!</strong>
              </div>
              <div className="bg-white/10 rounded-lg p-3">
                <strong>15% OFF Carrots when you buy 5kg+</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <CategoryFilter 
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              quantity={quantities[product.id] || 0}
              onQuantityChange={handleQuantityChange}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </main>


      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveFromCart}
        onOrderComplete={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onOrderComplete={() => {
          setIsCheckoutOpen(false);
          handleOrderComplete();
        }}
      />

      <N8nTestButton />
    </div>
  );
}

export default App;