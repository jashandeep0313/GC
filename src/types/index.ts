export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  sizes: string[];
  category: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}

export interface Testimonial {
  id: number;
  name: string;
  position: string;
  image: string;
  quote: string;
  rating: number;
}

export interface ProcessStep {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Benefit {
  id: number;
  title: string;
  description: string;
  icon: string;
}