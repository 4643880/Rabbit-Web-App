export const TEXTS = {
  ERROR: {
    PRODUCTS_NOT_FOUND: 'No products found.'
  },
  ADMIN_DASHBOARD_TITLE: 'Admin Dashboard',
  ORDER_MANAGEMENT: {
    TITLE: 'Order Management',
    TABLE: {
      ORDER_ID: 'Order ID',
      CUSTOMER: 'Customer',
      TOTAL_PRICE: 'Total Price',
      STATUS: 'Status',
      ACTIONS: 'Actions',
      DELIVERY_STATUS: {
        PROCESSING: 'Processing',
        DELIVERED: 'Delivered',
        SHIPPED: 'Shipped',
        CANCELLED: 'Cancelled'
      },
      MARK_BUTTON: 'Mark as Delivered',
      NO_ORDERS_FOUND: 'No Orders Found.'
    }
  },
  EDIT_PRODUCT: {
    FORM: {
      PRODUCT_NAME: 'Product Name',
      PRODUCT_NAME_PLACEHOLDER: 'Enter product name',

      PRODUCT_DESCRIPTION: 'Product Description',
      PRODUCT_DESCRIPTION_PLACEHOLDER: 'Enter a brief product description',

      PRODUCT_PRICE: 'Product Price',
      PRODUCT_PRICE_PLACEHOLDER: 'Enter product price',

      COUNT_IN_STOCK: 'Count In Stock',
      COUNT_IN_STOCK_PLACEHOLDER: 'Enter available stock quantity',

      PRODUCT_SKU: 'Product SKU',
      PRODUCT_SKU_PLACEHOLDER: 'Enter product SKU (e.g., ABC-1234)',

      PRODUCT_SIZES: 'Available Sizes',
      PRODUCT_SIZES_PLACEHOLDER:
        'Enter sizes separated by commas (e.g., S, M, L, XL)',

      PRODUCT_COLORS: 'Available Colors',
      PRODUCT_COLORS_PLACEHOLDER:
        'Enter colors separated by commas (e.g., Red, Blue, Green)',

      PRODUCT_IMAGES: 'Product Images',

      VALIDATION: {
        PRODUCT_NAME_REQUIERD: 'Product name is required',
        NAME_MIN: 'Name must be at least 2 characters',
        NAME_NO_NUMBERS: 'Name must not contain numbers or special characters',

        PRODUCT_DESCRIPTION_REQUIRED: 'Product description is required',
        DESCRIPTION_MIN: 'Description must be at least 10 characters',

        PRODUCT_PRICE_REQUIRED: 'Product price is required',
        PRICE_MIN: 'Price must be greater than 0',

        COUNT_IN_STOCK_REQUIRED: 'Stock count is required',
        COUNT_MIN: 'Stock count cannot be negative',

        PRODUCT_SKU_REQUIRED: 'Product SKU is required',
        SKU_INVALID:
          'SKU can only contain letters, numbers, hyphens, and underscores',

        PRODUCT_SIZES_REQUIRED: 'Sizes are required',
        SIZES_INVALID:
          'Please enter at least one valid size, separated by commas',

        PRODUCT_COLORS_REQUIRED: 'Colors are required',
        COLORS_INVALID:
          'Please enter at least one valid color, separated by commas',

        PRODUCT_IMAGES_REQUIRED: 'At least one image is required',
        IMAGES_INVALID: 'Please select at least one valid image file'
      }
    }
  },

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
  },
  COLLECTION_PAGE: {
    TITLE: 'All Collection',
    MOBILE_FILTER: 'Filter'
  },
  HOME: {
    BEST_SELLER: 'Best Seller',
    TOP_WOMEN_WEAR: 'Top Wears for Women'
  },
  AUTH: {
    LOGIN: {
      BRAND_NAME: 'Rabbit',
      GREETING: 'Hey there! 👋',
      SUBTITLE: 'Enter Your Username and Password to Log In',
      EMAIL_LABEL: 'Email',
      EMAIL_PLACEHOLDER: 'Enter your email address',
      PASSWORD_LABEL: 'Password',
      PASSWORD_PLACEHOLDER: 'Enter your password',
      SIGN_IN: 'Sign In',
      NO_ACCOUNT: "Don't have an account?",
      REGISTER_LINK: 'Register',
      VALIDATION: {
        EMAIL_REQUIRED: 'Email is required',
        EMAIL_INVALID: 'Email address must be a valid address',
        PASSWORD_REQUIRED: 'Password is required',
        PASSWORD_MIN: 'Password must be at least 8 characters',
        PASSWORD_UPPER: 'Must contain at least one uppercase letter',
        PASSWORD_LOWER: 'Must contain at least one lowercase letter',
        PASSWORD_NUMBER: 'Must contain at least one number',
        PASSWORD_SPECIAL: 'Must contain at least one special character'
      }
    },
    REGISTER: {
      TITLE: 'Hey there! 👋',
      SUBTITLE:
        'Create your account by entering your name, email, and password',
      NAME_LABEL: 'Name',
      NAME_PLACEHOLDER: 'Enter your full name',
      EMAIL_LABEL: 'Email',
      EMAIL_PLACEHOLDER: 'Enter your email address',
      PASSWORD_LABEL: 'Password',
      PASSWORD_PLACEHOLDER: 'Enter your password',
      BUTTON: 'Sign Up',
      ALREADY_ACCOUNT: 'Already have an account?',
      LOGIN_LINK: 'Sign in',
      VALIDATION: {
        NAME_REQUIRED: 'Name is required',
        NAME_MIN: 'Name must be at least 2 characters',
        NAME_NO_NUMBERS: 'Name must not contain numbers or special characters',
        EMAIL_REQUIRED: 'Email is required',
        EMAIL_INVALID: 'Email address must be a valid address',
        PASSWORD_REQUIRED: 'Password is required',
        PASSWORD_MIN: 'Password must be at least 8 characters',
        PASSWORD_UPPERCASE: 'Must contain at least one uppercase letter',
        PASSWORD_LOWERCASE: 'Must contain at least one lowercase letter',
        PASSWORD_NUMBER: 'Must contain at least one number',
        PASSWORD_SPECIAL: 'Must contain at least one special character'
      }
    }
  },
  MY_ORDERS: {
    LOADING_TEXT: 'Please wait...',
    TITLE: 'My Orders',
    TABLE_HEADERS: {
      IMAGE: 'Image',
      ORDER_ID: 'Order ID',
      CREATED: 'Created',
      SHIPPING_ADDRESS: 'Shipping Address',
      ITEMS: 'Items',
      PRICE: 'Price',
      STATUS: 'Status'
    },
    STATUS: {
      PAID: 'Paid',
      PENDING: 'Pending'
    },
    EMPTY_STATE: {
      TITLE: 'You have no orders yet',
      DESCRIPTION: 'Looks like you haven’t placed any orders yet.',
      BUTTON_TEXT: 'Start Shopping'
    }
  },
  ORDER_CONFIRMATION: {
    TITLE: 'Thank you for your order',
    ORDER_ID_LABEL: 'Order ID:',
    ORDER_DATE_LABEL: 'Order Date:',
    ESTIMATED_DELIVERY_LABEL: 'Estimated Delivery:',
    PAYMENT_SECTION: {
      TITLE: 'Payment',
      METHOD_PAYPAL: 'Paypal'
    },
    DELIVERY_SECTION: {
      TITLE: 'Delivery'
    },
    ITEM: {
      QTY_LABEL: 'Qty:'
    }
  },
  PROFILE: {
    NAME_PLACEHOLDER: 'John Doe',
    EMAIL_PLACEHOLDER: 'John@gmail.com',
    LOGOUT_BUTTON: 'Logout'
  },
  ORDERS: {
    DETAILS: {
      TITLE: 'Order Details',
      ORDER_ID_PREFIX: 'Order ID: #',
      PAYMENT_INFO_TITLE: 'Payment Info',
      PAYMENT_METHOD_PREFIX: 'Payment Method: ',
      PAYMENT_STATUS_PREFIX: 'Status: ',
      SHIPPING_INFO_TITLE: 'Shipping Info',
      SHIPPING_METHOD_PREFIX: 'Shipping Method: ',
      SHIPPING_ADDRESS_PREFIX: 'Address: ',
      PRODUCTS_TITLE: 'Products',
      TABLE: {
        NAME: 'Name',
        UNIT_PRICE: 'Unit Price',
        QUANTITY: 'Quantity',
        TOTAL: 'Total'
      },
      STATUS: {
        PAID: 'Paid',
        UNPAID: 'Unpaid',
        APPROVED: 'Approved',
        PENDING: 'Pending',
        DELIVERED: 'Delivered',
        PENDING_DELIVERY: 'Pending Delivery'
      },
      BACK_TO_MY_ORDERS: 'Back to My Orders',
      EMPTY: {
        TITLE: 'No Order Details Found',
        MESSAGE:
          'We couldn’t find any details for this order. It may have been deleted or the ID is incorrect.',
        GO_BACK: 'Go Back'
      }
    }
  }
};
