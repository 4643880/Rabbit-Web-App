export const mockOrders = [
  {
    _id: 'order001',
    createdAt: new Date('2025-06-18T10:00:00Z'),
    shippingAddress: {
      address: '123 Main Street',
      city: 'Lahore',
      postalCode: '54000',
      country: 'Pakistan'
    },
    orderItems: [
      {
        productId: '1',
        name: 'Leather Jacket',
        qty: 1,
        price: 100,
        image: 'https://picsum.photos/500/500?random=1'
      }
    ],
    paymentMethod: 'Credit Card',
    totalPrice: 100,
    isPaid: true,
    paidAt: new Date('2025-06-18T11:00:00Z'),
    isDelivered: false,
    deliveredAt: null
  },
  {
    _id: 'order002',
    createdAt: new Date('2025-06-17T09:30:00Z'),
    shippingAddress: {
      address: '456 Park Lane',
      city: 'Karachi',
      postalCode: '75500',
      country: 'Pakistan'
    },
    orderItems: [
      {
        productId: '2',
        name: 'Denim Jeans',
        qty: 2,
        price: 50,
        image: 'https://picsum.photos/500/500?random=2'
      },
      {
        productId: '5',
        name: 'T-Shirt',
        qty: 1,
        price: 20,
        image: 'https://example.com/images/tshirt.jpg'
      }
    ],
    paymentMethod: 'PayPal',
    totalPrice: 120,
    isPaid: true,
    paidAt: new Date('2025-06-17T10:00:00Z'),
    isDelivered: true,
    deliveredAt: new Date('2025-06-18T15:00:00Z')
  },
  {
    _id: 'order003',
    createdAt: new Date('2025-06-19T14:45:00Z'),
    shippingAddress: {
      address: '789 Liberty Road',
      city: 'Islamabad',
      postalCode: '44000',
      country: 'Pakistan'
    },
    orderItems: [
      {
        productId: '3',
        name: 'Sneakers',
        qty: 1,
        price: 80,
        image: 'https://picsum.photos/500/500?random=3'
      }
    ],
    paymentMethod: 'Cash on Delivery',
    totalPrice: 80,
    isPaid: false,
    paidAt: null,
    isDelivered: false,
    deliveredAt: null
  }
];
