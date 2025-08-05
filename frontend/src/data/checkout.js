export const checkout = {
  _id: '123343',
  createdAt: new Date(),
  checkoutItems: [
    {
      productId: '1',
      name: 'Jacket',
      color: 'black',
      size: 'XL',
      price: 150,
      quantity: 1,
      image: 'https://picsum.photos/500/500?random=1'
    },
    {
      productId: '2',
      name: 'Shirt',
      color: 'White',
      size: 'M',
      price: 120,
      quantity: 2,
      image: 'https://picsum.photos/500/500?random=2'
    }
  ],
  shippingAddress: {
    address: '123 Main Street',
    city: 'Lahore',
    postalCode: '54000',
    country: 'Pakistan'
  }
};
