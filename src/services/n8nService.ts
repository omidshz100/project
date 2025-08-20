interface N8nWebhookPayload {
  event: string;
  data: any;
  timestamp: string;
}

interface OrderData {
  orderId: string;
  customerEmail?: string;
  items: Array<{
    productId: string;
    productName: string;
    quantity: number;
    price: number;
    totalPrice: number;
    freeQuantity: number;
  }>;
  subtotal: number;
  total: number;
  promotionsApplied: Array<{
    productId: string;
    type: string;
    description: string;
  }>;
}

interface InventoryUpdateData {
  productId: string;
  productName: string;
  quantitySold: number;
  remainingStock?: number;
}

class N8nService {
  private baseUrl: string;
  private webhookUrls: {
    orderPlaced: string;
    inventoryUpdate: string;
    customerSignup: string;
    cartAbandoned: string;
  };

  constructor() {
    // Updated to use your ngrok webhook URL for all events
    this.webhookUrls = {
      orderPlaced: 'https://omidshz100business.app.n8n.cloud/webhook-test/webhook-test/webhook-test/d8344d09-6b20-4ca0-b756-8e4783acc3ef/order-placed',
      inventoryUpdate: 'https://omidshz100business.app.n8n.cloud/webhook-test/webhook-test/webhook-test/d8344d09-6b20-4ca0-b756-8e4783acc3ef/inventory-update',
      customerSignup: 'https://omidshz100business.app.n8n.cloud/webhook-test/webhook-test/webhook-test/d8344d09-6b20-4ca0-b756-8e4783acc3ef/customer-signup',
      cartAbandoned: 'https://omidshz100business.app.n8n.cloud/webhook-test/webhook-test/webhook-test/d8344d09-6b20-4ca0-b756-8e4783acc3ef/cart-abandoned'
    };
  }

  private async sendWebhook(url: string, payload: N8nWebhookPayload): Promise<void> {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        console.error(`n8n webhook failed: ${response.status} ${response.statusText}`);
      }
    } catch (error) {
      console.error('Error sending n8n webhook:', error);
    }
  }

  async triggerOrderPlaced(orderData: OrderData): Promise<void> {
    const payload: N8nWebhookPayload = {
      event: 'order_placed',
      data: orderData,
      timestamp: new Date().toISOString()
    };

    await this.sendWebhook(this.webhookUrls.orderPlaced, payload);
  }

  async triggerInventoryUpdate(inventoryData: InventoryUpdateData[]): Promise<void> {
    const payload: N8nWebhookPayload = {
      event: 'inventory_update',
      data: { items: inventoryData },
      timestamp: new Date().toISOString()
    };

    await this.sendWebhook(this.webhookUrls.inventoryUpdate, payload);
  }

  async triggerCustomerSignup(customerData: { email: string; name?: string }): Promise<void> {
    const payload: N8nWebhookPayload = {
      event: 'customer_signup',
      data: customerData,
      timestamp: new Date().toISOString()
    };

    await this.sendWebhook(this.webhookUrls.customerSignup, payload);
  }

  async triggerCartAbandoned(cartData: { 
    customerEmail?: string; 
    items: any[]; 
    cartValue: number;
    abandonedAt: string;
  }): Promise<void> {
    const payload: N8nWebhookPayload = {
      event: 'cart_abandoned',
      data: cartData,
      timestamp: new Date().toISOString()
    };

    await this.sendWebhook(this.webhookUrls.cartAbandoned, payload);
  }
}

export const n8nService = new N8nService();
export type { OrderData, InventoryUpdateData };