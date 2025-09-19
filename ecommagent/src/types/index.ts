export type Category = 'yoga' | 'running' | 'gym' | 'all';

export type ProductSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'One Size';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  imageUrl: string;
  brand: string;
  colors: string[];
  sizes: ProductSize[];
  inStock: boolean;
  rating: number;
  reviews: number;
}

export interface CartItem {
  productId: string;
  product: Product;
  quantity: number;
  selectedSize: ProductSize;
  selectedColor: string;
}

export interface UserInfo {
  name: string;
  email: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  paymentInfo?: {
    cardType: string;
    lastFourDigits: string;
  };
}

export interface VoiceCommandIntent {
  intent: string;
  entities: Record<string, any>;
  confidence: number;
}

export interface AIResponse {
  intent: string;
  entities: Record<string, any>;
  response: string;
}
