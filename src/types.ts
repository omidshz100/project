export interface Product {
  id: string;
  name: string;
  category: 'fruits' | 'vegetables';
  price: number; // price per kg
  image: string;
  description: string;
  inStock: boolean;
  promotion?: {
    type: 'buy_x_get_y' | 'bulk_discount';
    buyQuantity: number;
    getQuantity?: number;
    discountPercent?: number;
    description: string;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
  totalPrice: number;
  freeQuantity: number;
}