
// Amplitude variables
export const AMPLITUDE_API_KEY = process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY;

// Braze variables
export const BRAZE_API_KEY = process.env.NEXT_PUBLIC_BRAZE_API_KEY;
export const BRAZE_ENDPOINT = process.env.NEXT_PUBLIC_BRAZE_API_ENDPOINT;

// Application variables
export const isProduction = process.env.NODE_ENV === 'production';
export const isDevelopment = process.env.NODE_ENV === 'development'
export const API_HOST = process.env.API_HOST;