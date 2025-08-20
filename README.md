# Fresh Produce Online Shop with n8n Integration

A modern, production-ready e-commerce platform for fresh fruits and vegetables with integrated n8n automation workflows.

## Features

### 🛒 E-commerce Core
- Product catalog with high-quality images
- Shopping cart with decimal quantity support (250g increments)
- Special promotions (Buy X Get Y Free, Bulk Discounts)
- Category filtering (Fruits, Vegetables, All)
- Responsive design for all devices
- Real-time price calculations

### 🤖 n8n Automation Integration
- **Order Processing**: Automatic order confirmation and processing
- **Inventory Management**: Real-time stock updates
- **Customer Communications**: Automated email notifications
- **Cart Abandonment**: Recovery workflows for abandoned carts
- **Delivery Scheduling**: Automated logistics coordination

## n8n Workflow Triggers

### 1. Order Placed
**Webhook URL**: `https://your-n8n-instance.com/webhook/order-placed`

**Payload**:
```json
{
  "event": "order_placed",
  "data": {
    "orderId": "ORD-1234567890",
    "customerEmail": "customer@example.com",
    "customerName": "John Doe",
    "customerAddress": "123 Main St, City, State",
    "items": [
      {
        "productId": "1",
        "productName": "Fresh Apples",
        "quantity": 2.5,
        "price": 3.99,
        "totalPrice": 9.98,
        "freeQuantity": 0.5
      }
    ],
    "subtotal": 45.50,
    "deliveryFee": 0,
    "total": 45.50,
    "promotionsApplied": [...]
  },
  "timestamp": "2024-01-15T10:30:00Z"
}
```

**Suggested n8n Workflow Actions**:
- Send order confirmation email to customer
- Create invoice in accounting system
- Update CRM with customer data
- Schedule delivery
- Send notification to warehouse

### 2. Inventory Update
**Webhook URL**: `https://your-n8n-instance.com/webhook/inventory-update`

**Payload**:
```json
{
  "event": "inventory_update",
  "data": {
    "items": [
      {
        "productId": "1",
        "productName": "Fresh Apples",
        "quantitySold": 2.5
      }
    ]
  },
  "timestamp": "2024-01-15T10:30:00Z"
}
```

**Suggested n8n Workflow Actions**:
- Update inventory management system
- Check stock levels and reorder if needed
- Update product availability on website
- Generate low-stock alerts

### 3. Cart Abandonment
**Webhook URL**: `https://your-n8n-instance.com/webhook/cart-abandoned`

**Payload**:
```json
{
  "event": "cart_abandoned",
  "data": {
    "customerEmail": "customer@example.com",
    "items": [...],
    "cartValue": 35.50,
    "abandonedAt": "2024-01-15T10:30:00Z"
  },
  "timestamp": "2024-01-15T10:35:00Z"
}
```

**Suggested n8n Workflow Actions**:
- Send cart recovery email after 1 hour
- Offer discount code after 24 hours
- Follow up with personalized recommendations
- Track abandonment analytics

### 4. Customer Signup
**Webhook URL**: `https://your-n8n-instance.com/webhook/customer-signup`

**Payload**:
```json
{
  "event": "customer_signup",
  "data": {
    "email": "customer@example.com",
    "name": "John Doe"
  },
  "timestamp": "2024-01-15T10:30:00Z"
}
```

**Suggested n8n Workflow Actions**:
- Send welcome email with discount code
- Add to email marketing list
- Create customer profile in CRM
- Send onboarding sequence

## Setup Instructions

### 1. Configure n8n Webhooks
1. In your n8n instance, create webhook nodes for each trigger
2. Copy the webhook URLs
3. Update the URLs in `src/services/n8nService.ts`

### 2. Environment Variables (Optional)
Create a `.env` file for production:
```env
VITE_N8N_BASE_URL=https://your-n8n-instance.com/webhook
VITE_N8N_ORDER_WEBHOOK=order-placed
VITE_N8N_INVENTORY_WEBHOOK=inventory-update
VITE_N8N_CUSTOMER_WEBHOOK=customer-signup
VITE_N8N_CART_WEBHOOK=cart-abandoned
```

### 3. Example n8n Workflows

#### Order Confirmation Workflow
1. **Webhook Trigger** → Receive order data
2. **Email Node** → Send confirmation to customer
3. **HTTP Request** → Update inventory system
4. **Slack/Teams** → Notify fulfillment team
5. **Delay** → Wait 1 hour
6. **Email Node** → Send delivery tracking info

#### Cart Abandonment Recovery
1. **Webhook Trigger** → Receive abandonment data
2. **Delay** → Wait 1 hour
3. **Email Node** → Send recovery email
4. **Delay** → Wait 24 hours
5. **Email Node** → Send discount offer
6. **Delay** → Wait 3 days
7. **Email Node** → Final follow-up

## Technical Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Automation**: n8n Integration
- **Deployment**: Bolt Hosting

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Production Considerations

1. **Security**: Validate webhook signatures in production
2. **Rate Limiting**: Implement rate limiting for webhook endpoints
3. **Error Handling**: Add retry logic for failed webhook calls
4. **Monitoring**: Set up monitoring for webhook delivery
5. **Authentication**: Add proper authentication for sensitive operations

## License

MIT License - feel free to use this project for commercial purposes.