
import React, { createContext, useState, useContext, ReactNode, useRef, useEffect } from 'react';
import { User } from '../types';
import { mockUsers as initialUsers } from '../data/mock';

type RegisterData = Omit<User, 'id' | 'role' | 'loyaltyPoints' | 'totalSpent'>;

interface AuthContextType {
  user: User | null;
  users: User[];
  login: (email: string, password?: string) => User | null;
  logout: () => void;
  register: (data: RegisterData) => User | null;
  updateUser: (updatedData: Partial<User>) => void;
  deleteAccount: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USERS_STORAGE_KEY = 'top_conveniencia_users_list_v2';
const SESSION_STORAGE_KEY = 'top_conveniencia_session_v2';

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Inicialização síncrona da lista de usuários
  const [users, setUsers] = useState<User[]>(() => {
    try {
      const saved = localStorage.getItem(USERS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialUsers;
    } catch {
      return initialUsers;
    }
  });

  // Inicialização síncrona da sessão do usuário
  const [user, setUser] = useState<User | null>(() => {
    try {
      const savedSession = localStorage.getItem(SESSION_STORAGE_KEY);
      return savedSession ? JSON.parse(savedSession) : null;
    } catch {
      return null;
    }
  });

  const sessionTimer = useRef<number | null>(null);

  // Efeito para persistir a lista de usuários sempre que mudar (segunda camada de proteção)
  useEffect(() => {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  }, [users]);

  // Efeito para persistir a sessão e gerenciar o timer de expiração
  useEffect(() => {
    if (user) {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(user));
      startSessionTimer();
    } else {
      localStorage.removeItem(SESSION_STORAGE_KEY);
      clearSessionTimer();
    }
  }, [user]);

  const clearSessionTimer = () => {
    if (sessionTimer.current) {
      clearTimeout(sessionTimer.current);
      sessionTimer.current = null;
    }
  };

  const startSessionTimer = () => {
    clearSessionTimer();
    const SESSION_DURATION = 24 * 60 * 60 * 1000; // 24h
    sessionTimer.current = window.setTimeout(() => {
        logout();
    }, SESSION_DURATION);
  };

  const hashPassword = (pwd: string) => `hashed_${pwd}`;

  const login = (email: string, password?: string): User | null => {
    if (!password) return null;
    const foundUser = users.find(u => u.email === email);
    if (foundUser && foundUser.password === hashPassword(password)) {
      setUser(foundUser);
      return foundUser;
    }
    return null;
  };
  
  const register = (data: RegisterData): User | null => {
      // Verifica se já existe um usuário com o mesmo email na lista atualizada
      if (users.some(u => u.email === data.email)) return null;
      
      const newUser: User = {
        ...data,
        id: `u${Date.now()}`,
        role: 'customer',
        loyaltyPoints: 0,
        totalSpent: 0,
        password: hashPassword(data.password!),
      };
      
      const newUsersList = [...users, newUser];
      
      // Persistência síncrona IMEDIATA antes de qualquer navegação
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(newUsersList));
      
      setUsers(newUsersList);
      setUser(newUser);
      return newUser;
  };
  
  const updateUser = (updatedData: Partial<User>) => {
    if (!user) return;

    const updatedUser = { ...user, ...updatedData };
    const newUsersList = users.map(u => u.id === user.id ? updatedUser : u);
    
    // Persistência síncrona IMEDIATA
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(newUsersList));
    
    setUser(updatedUser);
    setUsers(newUsersList);
  };
  
  const deleteAccount = () => {
    if (!user) return;
    const newUsersList = users.filter(u => u.id !== user.id);
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(newUsersList));
    setUsers(newUsersList);
    logout();
  };

  const logout = () => {
    setUser(null);
    clearSessionTimer();
    localStorage.removeItem(SESSION_STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, users, login, logout, register, updateUser, deleteAccount }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
