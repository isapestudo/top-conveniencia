
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Order, OrderStatus } from '../types';
import { mockOrders } from '../data/mock';

interface OrderContextType {
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

const STORAGE_KEY = 'top_conveniencia_orders_v2';

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : mockOrders;
    } catch {
      return mockOrders;
    }
  });

  const addOrder = (order: Order) => {
    setOrders(currentOrders => {
      const newOrders = [order, ...currentOrders];
      // Persistência síncrona imediata para evitar "pedidos fantasmas"
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newOrders));
      return newOrders;
    });
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(currentOrders => {
      const newOrders = currentOrders.map(order => 
        order.id === orderId ? { ...order, status } : order
      );
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newOrders));
      return newOrders;
    });
  };

  return (
    <OrderContext.Provider value={{ orders, addOrder, updateOrderStatus }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = (): OrderContextType => {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};
