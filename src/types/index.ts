export interface Product {
  id: number;
  name: string;
  price: number;
  status: 'available' | 'unavailable';
  image: string;
  description: string;
  category: string;
  stock: number;
  rating: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user';
  avatar: string;
  joinedAt: string;
  status: 'active' | 'inactive';
}

export interface SalesData {
  month: string;
  sales: number;
  orders: number;
  revenue: number;
}

export interface StoreContextType {
  products: Product[];
  users: User[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  editProduct: (product: Product) => void;
  deleteProduct: (id: number) => void;
  changeUserRole: (userId: number, newRole: 'admin' | 'user') => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

export interface LoginCredentials {
  email: string;
  password: string;
}
