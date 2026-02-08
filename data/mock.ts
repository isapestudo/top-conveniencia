
import { Product, User, Order, OrderStatus } from '../types';

export const mockProducts: Product[] = [
  { id: '1', name: 'Coca-Cola 2L', description: 'Refrigerante de cola gelado.', price: 8.50, category: 'Bebidas', imageUrl: 'https://picsum.photos/seed/cocacola/400/400', stock: 50 },
  { id: '2', name: 'Salgadinho Doritos', description: 'Sabor queijo nacho.', price: 12.00, category: 'Snacks', imageUrl: 'https://picsum.photos/seed/doritos/400/400', stock: 30 },
  { id: '3', name: 'Cerveja Heineken 6-pack', description: 'Pack com 6 unidades long neck.', price: 35.90, category: 'Bebidas', imageUrl: 'https://picsum.photos/seed/heineken/400/400', stock: 20 },
  { id: '4', name: 'Barra de Chocolate Lacta', description: 'Chocolate ao leite cremoso.', price: 6.00, category: 'Doces', imageUrl: 'https://picsum.photos/seed/lacta/400/400', stock: 100 },
  { id: '5', name: 'Água Mineral 1.5L', description: 'Água sem gás.', price: 3.00, category: 'Bebidas', imageUrl: 'https://picsum.photos/seed/agua/400/400', stock: 80 },
  { id: '6', name: 'Pão de Forma Pullman', description: 'Pão de forma tradicional.', price: 9.50, category: 'Padaria', imageUrl: 'https://picsum.photos/seed/pullman/400/400', stock: 15 },
  { id: '7', name: 'Energético Red Bull', description: 'Lata 250ml.', price: 9.99, category: 'Bebidas', imageUrl: 'https://picsum.photos/seed/redbull/400/400', stock: 40 },
  { id: '8', name: 'Saco de Gelo 5kg', description: 'Gelo em cubos filtrado.', price: 15.00, category: 'Outros', imageUrl: 'https://picsum.photos/seed/gelo/400/400', stock: 25 },
];

export const mockUsers: User[] = [
    { id: 'u1', name: 'Cliente Fiel', email: 'cliente@fiel.com', phone: '11987654321', address: 'Rua das Flores, 123', role: 'customer', loyaltyPoints: 11000, totalSpent: 1500, password: 'hashed_123' },
    { id: 'u2', name: 'Novo Cliente', email: 'novo@cliente.com', phone: '11912345678', address: 'Avenida Principal, 456', role: 'customer', loyaltyPoints: 50, totalSpent: 25, password: 'hashed_123' },
    { id: 'admin', name: 'Admin', email: 'admin@top.com', phone: '11999999999', address: 'Loja', role: 'admin', loyaltyPoints: 0, totalSpent: 0, password: 'hashed_admin2026' },
];

export const mockOrders: Order[] = [
    { id: 'o1', userId: 'u1', items: [{...mockProducts[0], quantity: 2}, {...mockProducts[1], quantity: 1}], total: 29.00, status: OrderStatus.Delivered, date: '2023-10-25', deliveryType: 'delivery', deliveryFee: 5.00, address: 'Rua das Flores, 123', discountAmount: 0, paymentMethod: 'Pix' },
    { id: 'o2', userId: 'u2', items: [{...mockProducts[2], quantity: 1}], total: 35.90, status: OrderStatus.InTransit, date: '2023-10-26', deliveryType: 'delivery', deliveryFee: 7.00, address: 'Avenida Principal, 456', discountAmount: 0, paymentMethod: 'Dinheiro' },
    { id: 'o3', userId: 'u1', items: [{...mockProducts[4], quantity: 5}], total: 15.00, status: OrderStatus.ReadyForPickup, date: '2023-10-26', deliveryType: 'pickup', deliveryFee: 0, discountAmount: 0, paymentMethod: 'Cartão na Entrega' },
    { id: 'o4', userId: 'u1', items: [{...mockProducts[2], quantity: 6}, {...mockProducts[1], quantity: 1}], total: 227.40, status: OrderStatus.Delivered, date: new Date().toISOString(), deliveryType: 'delivery', deliveryFee: 10.00, address: 'Rua das Flores, 123', discountAmount: 11.37, paymentMethod: 'Pix' },
];
