import { Product, CartItem } from '../types';

export function calculateCartItem(product: Product, quantity: number): CartItem {
  let totalPrice = product.price * quantity;
  let freeQuantity = 0;

  if (product.promotion) {
    switch (product.promotion.type) {
      case 'buy_x_get_y':
        const sets = Math.floor(quantity / product.promotion.buyQuantity);
        freeQuantity = sets * (product.promotion.getQuantity || 0);
        break;
      
      case 'bulk_discount':
        if (quantity >= product.promotion.buyQuantity) {
          const discount = (product.promotion.discountPercent || 0) / 100;
          totalPrice = totalPrice * (1 - discount);
        }
        break;
    }
  }

  return {
    product,
    quantity,
    totalPrice,
    freeQuantity,
  };
}