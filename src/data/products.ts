import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Fresh Apples',
    category: 'fruits',
    price: 3.99,
    image: 'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Crisp and juicy red apples, perfect for snacking',
    inStock: true,
    promotion: {
      type: 'buy_x_get_y',
      buyQuantity: 3,
      getQuantity: 1,
      description: 'Buy 3kg, Get 1kg FREE!'
    }
  },
  {
    id: '2',
    name: 'Organic Bananas',
    category: 'fruits',
    price: 2.49,
    image: 'https://images.pexels.com/photos/2238309/pexels-photo-2238309.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Sweet and creamy organic bananas',
    inStock: true
  },
  {
    id: '3',
    name: 'Fresh Carrots',
    category: 'vegetables',
    price: 1.99,
    image: 'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Crunchy orange carrots, rich in vitamins',
    inStock: true,
    promotion: {
      type: 'bulk_discount',
      buyQuantity: 5,
      discountPercent: 15,
      description: '15% OFF when you buy 5kg+'
    }
  },
  {
    id: '4',
    name: 'Fresh Tomatoes',
    category: 'vegetables',
    price: 4.99,
    image: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Ripe and juicy tomatoes, perfect for cooking',
    inStock: true
  },
  {
    id: '5',
    name: 'Sweet Oranges',
    category: 'fruits',
    price: 3.49,
    image: 'https://images.pexels.com/photos/161559/background-bitter-breakfast-bright-161559.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Vitamin C packed sweet oranges',
    inStock: true,
    promotion: {
      type: 'buy_x_get_y',
      buyQuantity: 2,
      getQuantity: 1,
      description: 'Buy 2kg, Get 1kg FREE!'
    }
  },
  {
    id: '6',
    name: 'Fresh Broccoli',
    category: 'vegetables',
    price: 5.99,
    image: 'https://images.pexels.com/photos/47347/broccoli-vegetable-food-healthy-47347.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Nutritious green broccoli florets',
    inStock: true
  },
  {
    id: '7',
    name: 'Ripe Strawberries',
    category: 'fruits',
    price: 6.99,
    image: 'https://images.pexels.com/photos/89778/strawberries-frisch-ripe-sweet-89778.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Sweet and fragrant strawberries',
    inStock: true,
    promotion: {
      type: 'bulk_discount',
      buyQuantity: 3,
      discountPercent: 20,
      description: '20% OFF when you buy 3kg+'
    }
  },
  {
    id: '8',
    name: 'Fresh Spinach',
    category: 'vegetables',
    price: 3.99,
    image: 'https://images.pexels.com/photos/2255935/pexels-photo-2255935.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Nutrient-rich fresh spinach leaves',
    inStock: true
  },
  {
    id: '9',
    name: 'Granny Smith Apples',
    category: 'fruits',
    price: 4.49,
    image: 'https://images.pexels.com/photos/1510659/pexels-photo-1510659.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Tart and crisp green apples',
    inStock: true
  },
  {
    id: '10',
    name: 'Red Bell Peppers',
    category: 'vegetables',
    price: 7.99,
    image: 'https://images.pexels.com/photos/594137/pexels-photo-594137.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Sweet and crunchy red bell peppers',
    inStock: true,
    promotion: {
      type: 'buy_x_get_y',
      buyQuantity: 4,
      getQuantity: 1,
      description: 'Buy 4kg, Get 1kg FREE!'
    }
  }
];