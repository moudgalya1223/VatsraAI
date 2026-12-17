/**
 * Centralized API configuration for the Python FastAPI backend.
 * Update BASE_URL to your local IP (e.g., http://10.0.2.2:8000 for Android Emulator)
 * or your deployed Hugging Face Space / server URL.
 */
export const API_CONFIG = {
  BASE_URL: 'http://192.168.1.9:8000',
  ENDPOINTS: {
    HEALTH: '/health',
    CHECK_CLARITY: '/scan/check-clarity',
    MERCHANT_SCAN: '/merchant/scan',
    MERCHANT_PRODUCTS: '/merchant/products',
    USER_SCAN: '/user/scan',
  },
} as const;
