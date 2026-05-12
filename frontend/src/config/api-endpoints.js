export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/v1/users/login',
    REGISTER: '/api/v1/users/register',
    LOGOUT: '/api/v1/users/logout',
    REFRESH_TOKEN: '/api/v1/users/refresh-token'
  },
  PRODUCTS: {
    LIST: '/api/v1/products',
    DETAILS: id => `/api/v1/products/${id}`,
    SIMILAR: id => `/api/v1/products/similar/${id}`,
    NEW_ARRIVALS: `/api/v1/products/new-arrivals`,
    BEST_SELLER: `/api/v1/products/best-seller`,
    UPLOAD: `/api/v1/upload`
  },
  CART: {
    LIST: `/api/v1/cart`,
    MERGE: `/api/v1/cart/merge`,
    MERGE_LOCAL: `/api/v1/cart/merge-local-cart`
  },
  CHECKOUT: {
    CREATE: `/api/v1/checkout`,
    UPDATE: id => `/api/v1/checkout/${id}/pay`,
    FINALIZE: id => `/api/v1/checkout/${id}/finalize`
  },
  ORDER: {
    LIST: `/api/v1/orders/my-orders`,
    DETAILS: id => `/api/v1/orders/${id}`
  },
  ADMIN: {
    USERS: {
      ALL_USERS: `/api/v1/admin/users`,
      CREATE_USER: `/api/v1/admin/users`,
      UPDATE_USER: id => `/api/v1/admin/users/${id}`,
      DELETE_USER: id => `/api/v1/admin/users/${id}`
    },
    PRODUCT: {
      LIST: `/api/v1/admin/products`,
      CREATE: `/api/v1/admin/products`,
      UPDATE: id => `/api/v1/admin/products/${id}`,
      DELETE: id => `/api/v1/admin/products/${id}`,
      UPLOAD: `/api/v1/upload`
    },
    ORDER: {
      LIST: `/api/v1/admin/orders`,
      STATUS: id => `/api/v1/admin/orders/${id}/status`,
      DELETE: id => `/api/v1/admin/orders/${id}`
    }
  }
};
