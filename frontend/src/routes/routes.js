export const ROUTES = {
  HOME: '/',

  ADMIN: {
    DASHBOARD: '/admin',
    PRODUCTS: '/admin/products',
    ORDERS: '/admin/orders',
    EDIT_PRODUCT: id => `/admin/products/${id}/edit`
  },

  USER: {
    COLLECTIONS: {
      ALL: '/collections/all',
      FILTER: filters => {
        const query = new URLSearchParams(filters).toString();
        return `/collections/all?${query}`;
      }
    },
    PRODUCT: getProductId => `/product/${getProductId}`,
    MY_ORDERS: '/my-orders',
    CHECKOUT: '/checkout',
    ORDER_CONFIRMATION: '/order-confirmation',
    ORDER_DETAILS: orderId => `/order/${orderId}`
  },

  AUTH: {
    LOGIN: '/login',
    REGISTER: '/register'
  }
};
