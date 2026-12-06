// Placeholder for future real backend integration.
export const apiConfig = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || '',
  enabled: false, // keep demo-only by default
}
export async function get<T>(_path: string): Promise<T> {
  throw new Error('API integration is disabled in demo mode. See docs/technical.')
}
