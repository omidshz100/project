import React from 'react';

export default function N8nTestButton() {
  const handleTest = async () => {
    const url = 'https://omidshz100business.app.n8n.cloud/webhook-test/webhook-test/webhook-test/d8344d09-6b20-4ca0-b756-8e4783acc3ef/order-placed';
    const payload = {
      event: 'order_placed',
      data: {
        orderId: 'ORD-TEST',
        customerEmail: 'test@example.com',
        items: [
          { productId: '1', productName: 'Test Product', quantity: 1, price: 9.99, totalPrice: 9.99, freeQuantity: 0 }
        ],
        subtotal: 9.99,
        total: 9.99,
        promotionsApplied: []
      },
      timestamp: new Date().toISOString()
    };
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      alert('Webhook sent! Status: ' + res.status);
    } catch (e) {
      alert('Error sending webhook: ' + e);
    }
  };

  return (
    <button
      onClick={handleTest}
      style={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 10000,
        padding: '12px 24px',
        background: '#10b981',
        color: 'white',
        border: 'none',
        borderRadius: 8,
        fontWeight: 'bold',
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
        cursor: 'pointer'
      }}
    >
      Test n8n Webhook
    </button>
  );
}
