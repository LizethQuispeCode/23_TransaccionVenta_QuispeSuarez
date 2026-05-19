export const API_CONFIG = {
  baseUrl: 'http://localhost:8080/api',
  useMockData: false,
  endpoints: {
    clients: '/customers',
    products: '/products',
    sales: '/sales'
  }
} as const;