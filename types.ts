export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  tags: string[];
}

export interface StylistRecommendation {
  productId: string;
  reasoning: string;
}

export interface StylistResponse {
  recommendations: StylistRecommendation[];
  stylistComment: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}