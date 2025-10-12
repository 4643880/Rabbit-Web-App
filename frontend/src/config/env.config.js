const config = {
  devModeName: String(import.meta.env.VITE_DEV_MODE_NAME || ''),
  devModeEmail: String(import.meta.env.VITE_DEV_MODE_EMAIL || ''),
  devModePassword: String(import.meta.env.VITE_DEV_MODE_PASSWORD || ''),
  paypalClientId: String(import.meta.env.VITE_PAYPAL_CLIENT_ID),

  backendURL: String(import.meta.env.VITE_BACKEND_BASE_URL),

  loginDefault: {
    email: import.meta.env.DEV
      ? String(import.meta.env.VITE_DEV_MODE_EMAIL || '')
      : '',
    password: import.meta.env.DEV
      ? String(import.meta.env.VITE_DEV_MODE_PASSWORD || '')
      : ''
  },

  registerDefault: {
    name: import.meta.env.DEV
      ? String(import.meta.env.VITE_DEV_MODE_NAME || '')
      : '',
    email: import.meta.env.DEV
      ? String(import.meta.env.VITE_DEV_MODE_EMAIL || '')
      : '',
    password: import.meta.env.DEV
      ? String(import.meta.env.VITE_DEV_MODE_PASSWORD || '')
      : ''
  },

  defaultValuesForUserCreationFromAdmin: {
    name: import.meta.env.DEV
      ? String(import.meta.env.VITE_DEV_MODE_ADMIN_USER_NAME || '')
      : '',
    email: import.meta.env.DEV
      ? String(import.meta.env.VITE_DEV_MODE_ADMIN_USER_EMAIL || '')
      : '',
    password: import.meta.env.DEV
      ? String(import.meta.env.VITE_DEV_MODE_ADMIN_USER_PASSWORD || '')
      : '',
    role: import.meta.env.DEV
      ? String(import.meta.env.VITE_DEV_MODE_ADMIN_USER_ROLE || '')
      : ''
  }
};

export default config;
