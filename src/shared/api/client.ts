/**
 * Client API centralisé
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '';

export const apiClient = {
  get: async <T>(endpoint: string): Promise<T> => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  },
};
