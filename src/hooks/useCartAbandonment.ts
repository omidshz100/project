import { useEffect, useRef } from 'react';
import { CartItem } from '../types';
import { n8nService } from '../services/n8nService';

interface UseCartAbandonmentProps {
  cartItems: CartItem[];
  customerEmail?: string;
}

export function useCartAbandonment({ cartItems, customerEmail }: UseCartAbandonmentProps) {
  const timeoutRef = useRef<NodeJS.Timeout>();
  const lastCartStateRef = useRef<CartItem[]>([]);

  useEffect(() => {
    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Only track abandonment if cart has items
    if (cartItems.length > 0) {
      // Set new timeout for 30 minutes (1800000ms)
      // For demo purposes, using 5 minutes (300000ms)
      timeoutRef.current = setTimeout(() => {
        const cartValue = cartItems.reduce((sum, item) => sum + item.totalPrice, 0);
        
        // Trigger cart abandonment workflow
        n8nService.triggerCartAbandoned({
          customerEmail,
          items: cartItems.map(item => ({
            productId: item.product.id,
            productName: item.product.name,
            quantity: item.quantity,
            price: item.product.price,
            totalPrice: item.totalPrice
          })),
          cartValue,
          abandonedAt: new Date().toISOString()
        });
      }, 300000); // 5 minutes for demo, change to 1800000 for 30 minutes
    }

    lastCartStateRef.current = cartItems;

    // Cleanup timeout on unmount
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [cartItems, customerEmail]);
}