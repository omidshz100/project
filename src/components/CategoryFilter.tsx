import React from 'react';
import { Apple, Carrot, Grid3X3 } from 'lucide-react';

interface CategoryFilterProps {
  selectedCategory: 'all' | 'fruits' | 'vegetables';
  onCategoryChange: (category: 'all' | 'fruits' | 'vegetables') => void;
}

export function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  const categories = [
    { id: 'all' as const, label: 'All Products', icon: Grid3X3 },
    { id: 'fruits' as const, label: 'Fruits', icon: Apple },
    { id: 'vegetables' as const, label: 'Vegetables', icon: Carrot },
  ];

  return (
    <div className="flex space-x-4 mb-8">
      {categories.map((category) => {
        const Icon = category.icon;
        return (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors ${
              selectedCategory === category.id
                ? 'bg-green-600 text-white'
                : 'bg-white text-gray-700 hover:bg-green-50 hover:text-green-600'
            }`}
          >
            <Icon className="h-5 w-5" />
            <span>{category.label}</span>
          </button>
        );
      })}
    </div>
  );
}