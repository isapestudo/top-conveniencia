
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  stock: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export enum OrderStatus {
  Confirmed = 'Pedido Confirmado',
  Preparing = 'Em Preparação',
  InTransit = 'Em Rota',
  Delivered = 'Entregue',
  ReadyForPickup = 'Pronto para Retirada',
  PickedUp = 'Retirado',
}

export interface Neighborhood {
  id: string;
  name: string;
  fee: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  date: string;
  deliveryType: 'delivery' | 'pickup';
  deliveryFee: number;
  address?: string;
  neighborhood?: string;
  discountAmount?: number;
  paymentMethod: string;
  changeFor?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  neighborhood?: string;
  role: 'customer' | 'admin';
  loyaltyPoints: number;
  totalSpent: number;
  password?: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  points: number;
  isCompleted: boolean;
}

export interface LoyaltySettings {
    percentage: number; 
    minPurchase: number;
    requiredPoints: number;
    requiredSpent: number;
}

export interface SiteSettings {
    storeName: string;
    logoUrl?: string;
    phone: string;
    whatsapp: string;
    contactEmail: string;
    address: string;
    instagram?: string;
    neighborhoods: Neighborhood[];
    pixLink?: string;
    categories: string[];
    loyalty: LoyaltySettings;
}
