export const TEXTS = {
  ADMIN_DASHBOARD_TITLE: 'Admin Dashboard',
  BRAND_NAME: 'Rabbit',
  FEATURED_COLLECTION: {
    SUBTITLE: 'Comfort and Style',
    TITLE: 'Apparel made for your everyday life',
    DESCRIPTION:
      'Discover high-quality, comfortable clothing that effortlessly blends fashion and function. Designed to make you look and feel great everyday.',
    BUTTON_TEXT: 'Shop Now'
  },
  PAYPAL: {
    STYLE: {
      LAYOUT: 'vertical'
    }
  },
  CART_DRAWER: {
    TITLE: 'Your Cart',
    CHECKOUT_BUTTON: 'Checkout',
    CHECKOUT_NOTE: 'Shipping, Taxes, and discount codes calculated at checkout.'
  },
  FORMS: {
    ADD_NEW_USER: 'Add New User',
    LABELS: {
      NAME: 'Name',
      EMAIL: 'Email',
      PASSWORD: 'Password',
      ROLE: 'Role'
    },
    PLACEHOLDERS: {
      NAME: "Enter user's name",
      EMAIL: 'Enter your email address',
      PASSWORD: 'Enter your password',
      ROLE_SELECT: '-- Select a role --'
    },
    VALIDATIONS: {
      NAME_REQUIRED: 'Name is required',
      NAME_PATTERN:
        'Name must contain only letters and be at least 2 characters',
      EMAIL_REQUIRED: 'Email is required',
      EMAIL_PATTERN: 'Email address must be a valid address',
      PASSWORD_REQUIRED: 'Password is required',
      PASSWORD_MIN_LENGTH: 'Password must be at least 8 characters',
      PASSWORD_UPPERCASE: 'Must contain at least one uppercase letter',
      PASSWORD_LOWERCASE: 'Must contain at least one lowercase letter',
      PASSWORD_NUMBER: 'Must contain at least one number',
      PASSWORD_SPECIAL: 'Must contain at least one special character',
      ROLE_REQUIRED: 'Role is required'
    },
    ROLES: {
      CUSTOMER: 'Customer',
      ADMIN: 'Admin'
    },
    BUTTONS: {
      ADD_USER: 'Add User'
    }
  },
  TABLE: {
    NAME: 'Name',
    EMAIL: 'Email',
    ROLE: 'Role',
    ACTIONS: 'Actions',
    DELETE: 'Delete',
    PRICE: 'Price',
    SKU: 'SKU'
  },
  BUTTONS: {
    LOGOUT: 'Logout',
    EDIT: 'Edit',
    DELETE: 'Delete'
  },
  PAGES: {
    EDIT_PRODUCT: 'Edit Product',
    PRODUCT_MANAGEMENT: 'Product Management',
    USER_MANAGEMENT: 'User Management'
  },
  MESSAGES: {
    NO_PRODUCTS: 'No Products Found.'
  },
  FOOTER_CREDIT: 'Developed by Aizaz Haider',
  CART: {
    LABELS: {
      SIZE: 'size',
      COLOR: 'color',
      QUANTITY_DECREASE: '-',
      QUANTITY_INCREASE: '+'
    },
    BUTTONS: {
      REMOVE_ITEM: 'Remove item'
    }
  },
  FOOTER: {
    NEWSLETTER: {
      TITLE: 'Newsletter',
      DESCRIPTION:
        'Be the first to hear about new products, exclusive events, and online offers.',
      OFFER: 'Sign up and get 10% off on your first order.',
      PLACEHOLDER_EMAIL: 'Enter your email.',
      BUTTON_SUBSCRIBE: 'Subscribe'
    },
    SHOP: 'Shop',
    SUPPORT: 'Support',
    FOLLOW_US: 'Follow Us',
    CALL_US: 'Call Us',
    PHONE_NUMBER: '+92-345678910',
    COPYRIGHT: year =>
      `© ${year} Aizaz Haider — Built with passion and purpose.`
  },
  HERO: {
    TITLE_LINE_1: 'Vacation',
    TITLE_LINE_2: 'Ready',
    SUBTITLE:
      'Explore our vacation-ready outfits with fast worldwide shipping.',
    BUTTON: 'Shop Now'
  },
  NAV: {
    MENU_TITLE: 'Menu',
    ADMIN: 'Admin'
  },
  TOPBAR: {
    MESSAGE: 'We ship world wide - Fast and reliable shipping!',
    PHONE: '+92 312 - 345678910'
  },
  BRAND_FEATURES: [
    {
      ICON: 'HiShoppingBag',
      TITLE: 'Free International Shipping',
      DESCRIPTION: 'On all orders over $100.00'
    },
    {
      ICON: 'HiArrowPathRoundedSquare',
      TITLE: '45 Days Return',
      DESCRIPTION: 'Money back Guarantee'
    },
    {
      ICON: 'HiOutlineCreditCard',
      TITLE: 'Secure Checkout',
      DESCRIPTION: '100% secure checkout process'
    }
  ],
  FILTER_SIDEBAR: {
    TITLE: 'Filter',
    CATEGORY: 'Category',
    GENDER: 'Gender',
    COLOR: 'Color',
    SIZE: 'Size',
    MATERIAL: 'Material',
    BRAND: 'Brand',
    PRICE_RANGE: 'Price Range',
    PRICE_MIN: '$0'
  },
  GENDER_COLLECTION: {
    WOMEN_TITLE: "Women's Collection",
    MEN_TITLE: "Men's Collection",
    SHOP_NOW: 'Shop Now'
  },
  NEW_ARRIVALS: {
    TITLE: 'Explore New Arrivals',
    DESCRIPTION:
      'Discover the latest styles straight off the runway, freshly added to keep your wardrobe on the cutting edge of fashion.'
  },
  PRODUCT_DETAILS: {
    COLORS_LABEL: 'Colors:',
    SIZE_LABEL: 'Size:',
    QUANTITY_LABEL: 'Quantity:',
    ADD_TO_CART: 'Add to Cart',
    ADDING_TO_CART: 'Adding...',
    CHARACTERISTICS_TITLE: 'Characteristics:',
    CHARACTERISTICS: {
      BRAND: 'Brand',
      MATERIAL: 'Material'
    },
    YOU_MAY_ALSO_LIKE: 'You May Also Like'
  },
  SORT_OPTIONS: {
    DEFAULT: 'Default',
    PRICE_ASC: 'Price: Low to High',
    PRICE_DESC: 'Price: High to Low',
    POPULARITY: 'Popularity'
  },
  ADMIN_HOME: {
    TITLE: 'Admin Dashboard',
    REVENUE: 'Revenue',
    TOTAL_ORDERS: 'Total Orders',
    MANAGE_ORDERS: 'Manage Orders',
    TOTAL_PRODUCTS: 'Total Products',
    MANAGE_PRODUCTS: 'Manage Products',
    RECENT_ORDERS: 'Recent Orders',
    TABLE_HEADERS: {
      ORDER_ID: 'Order Id',
      USER: 'User',
      TOTAL_PRICE: 'Total Price',
      STATUS: 'Status'
    },
    NO_ORDERS: {
      TITLE: 'No Orders Yet',
      MESSAGE:
        'Your customers haven’t placed any orders yet. Once they do, you’ll see them listed here.',
      ADD_PRODUCT: 'Add New Product'
    }
  },
  CHECKOUT: {
    TITLE: 'Checkout',
    CONTACT_DETAILS: 'Contact Details',
    EMAIL: 'Email',
    DELIVERY: 'Delivery',
    FIRST_NAME: 'First Name',
    LAST_NAME: 'Last Name',
    ADDRESS: 'Address',
    CITY: 'City',
    POSTAL_CODE: 'Postal Code',
    COUNTRY: 'Country',
    PHONE_NUMBER: 'Phone Number',
    CONTINUE_TO_PAYMENT: 'Continue to Payment',
    PAY_WITH_PAYPAL: 'Pay with Paypal',
    PAYMENT_FAILED: 'Payment Failed. Try again.',
    ORDER_SUMMARY: 'Order Summary',
    SIZE: 'Size',
    COLOR: 'Color',
    SUBTOTAL: 'Subtotal',
    SHIPPING: 'Shipping',
    SHIPPING_FREE: 'Free',
    TOTAL: 'Total'
  }
};
