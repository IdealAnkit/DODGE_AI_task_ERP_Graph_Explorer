// On Vercel the API runs on the same address as the site.
// In development it runs separately on port 3001.
export const API_BASE = import.meta.env.DEV
  ? import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001'
  : '';
