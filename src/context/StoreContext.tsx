import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { mockProducts, mockUsers } from '../data/mockData';
import type { Product, User, StoreContextType } from '../types';

const StoreContext = createContext<StoreContextType | null>(null);

interface StoreProviderProps {
  children: ReactNode;
}

export function StoreProvider({ children }: StoreProviderProps) {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
  });
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('isAuthenticated') === 'true';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  function toggleTheme() {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  }

  function login(email: string, password: string): boolean {
    // Demo credentials
    if (email === 'admin@store.com' && password === 'admin123') {
      setIsAuthenticated(true);
      localStorage.setItem('isAuthenticated', 'true');
      return true;
    }
    return false;
  }

  function logout() {
    setIsAuthenticated(false);
    localStorage.removeItem('isAuthenticated');
  }

  function addProduct(newProduct: Omit<Product, 'id'>) {
    setProducts(prev => [...prev, { ...newProduct, id: Date.now() }]);
  }

  function editProduct(updatedProduct: Product) {
    setProducts(prev =>
      prev.map(p => (p.id === updatedProduct.id ? updatedProduct : p))
    );
  }

  function deleteProduct(id: number) {
    setProducts(prev => prev.filter(p => p.id !== id));
  }

  function changeUserRole(userId: number, newRole: 'admin' | 'user') {
    setUsers(prev =>
      prev.map(u => (u.id === userId ? { ...u, role: newRole } : u))
    );
  }

  return (
    <StoreContext.Provider value={{
      products, users,
      addProduct, editProduct, deleteProduct, changeUserRole,
      theme, toggleTheme,
      isAuthenticated, login, logout,
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextType {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
}
