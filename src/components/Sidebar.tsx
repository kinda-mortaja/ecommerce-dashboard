import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Package, PlusCircle, Users, ShoppingCart, LogOut, ChevronRight, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/products', icon: Package, label: 'Products' },
  { to: '/add-product', icon: PlusCircle, label: 'Add Product' },
  { to: '/users', icon: Users, label: 'Users' },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { logout } = useStore();

  return (
    <>
      {isOpen && (
        <div className="sidebar-overlay" onClick={onClose} />
      )}

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <ShoppingCart size={22} />
          <span>NexStore</span>
          <button className="sidebar-close" onClick={onClose} aria-label="Close menu">
            <X size={16} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map(({ to, icon: Icon, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                isActive ? 'sidebar-link active' : 'sidebar-link'
              }
            >
              <Icon size={18} />
              <span>{label}</span>
              <ChevronRight size={14} className="sidebar-arrow" />
            </NavLink>
          ))}
        </nav>

        <button className="sidebar-logout" onClick={logout}>
          <LogOut size={16} />
          <span>Logout</span>
        </button>
      </aside>
    </>
  );
}
