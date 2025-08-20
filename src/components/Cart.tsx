import React from 'react';
import { CartItem } from '../types';


interface CartProps {
	isOpen: boolean;
	onClose: () => void;
	cartItems: CartItem[];
	onUpdateQuantity: (productId: string, newQuantity: number) => void;
	onRemoveItem: (productId: string) => void;
	onOrderComplete: () => void;
}


export function Cart({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onOrderComplete }: CartProps) {
	if (!isOpen) return null;
	const total = cartItems.reduce((sum, item) => sum + item.totalPrice, 0);
	return (
		<div className="fixed inset-0 z-50 flex justify-end">
			{/* Backdrop */}
			<div
				className="absolute inset-0 bg-black bg-opacity-40 transition-opacity"
				onClick={onClose}
				aria-label="Close cart backdrop"
			/>
			{/* Cart Panel */}
			<div
				className="relative w-full max-w-md h-full bg-white shadow-lg overflow-y-auto p-6 z-10"
				onClick={e => e.stopPropagation()}
			>
				<button
					className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-2xl font-bold"
					onClick={onClose}
					aria-label="Close cart"
				>×</button>
				<h2 className="text-2xl font-bold mb-4">Your Cart</h2>
				{cartItems.length === 0 ? (
					<p className="text-gray-500">Your cart is empty.</p>
				) : (
					<ul className="divide-y divide-gray-200 mb-4">
						{cartItems.map(item => (
							<li key={item.product.id} className="py-4 flex items-center justify-between">
								<div>
									<div className="font-semibold">{item.product.name}</div>
									<div className="text-sm text-gray-500">{item.quantity}kg{item.freeQuantity > 0 && ` (+${item.freeQuantity} free)`}</div>
									<div className="text-sm text-gray-700">${item.totalPrice.toFixed(2)}</div>
								</div>
								<div className="flex items-center space-x-2">
									<button
										className="px-2 py-1 bg-gray-200 rounded"
										onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
										disabled={item.quantity <= 1}
									>-</button>
									<span>{item.quantity}</span>
									<button
										className="px-2 py-1 bg-gray-200 rounded"
										onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
									>+</button>
									<button
										className="ml-2 px-2 py-1 bg-red-500 text-white rounded"
										onClick={() => onRemoveItem(item.product.id)}
									>Remove</button>
								</div>
							</li>
						))}
					</ul>
				)}
				<div className="flex justify-between items-center font-bold text-lg mb-4">
					<span>Total:</span>
					<span>${total.toFixed(2)}</span>
				</div>
				<button
					className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors"
					onClick={onOrderComplete}
					disabled={cartItems.length === 0}
				>Checkout</button>
			</div>
		</div>
	);
}