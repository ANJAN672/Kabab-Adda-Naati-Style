export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: 'Starter' | 'Main Course' | 'Biryani' | 'Beverage';
}

export interface User {
  username: string;
  isAdmin: boolean;
}

export interface AiState {
  isLoading: boolean;
  error: string | null;
  resultUrl: string | null;
}
