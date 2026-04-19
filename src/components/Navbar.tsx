import { Sun, Moon, Bell, Menu } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface NavbarProps {
  onMenuClick: () => void;
}

export default function Navbar({ onMenuClick }: NavbarProps) {
  const { theme, toggleTheme } = useStore();

  return (
    <header className="navbar">
      {/* Hamburger — visible on mobile only */}
      <button className="hamburger" onClick={onMenuClick} aria-label="Open menu">
        <Menu size={20} />
      </button>

      <div className="navbar-search">
        <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
        <input
          type="text"
          placeholder="Search anything..."
          className="navbar-search-input"
        />
      </div>

      <div className="navbar-actions">
        <button className="icon-btn" aria-label="Notifications">
          <Bell size={18} />
          <span className="notif-badge">3</span>
        </button>

        <button className="icon-btn theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        <div className="navbar-user">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin"
            alt="Admin"
            className="navbar-avatar"
          />
          <div className="navbar-user-info">
            <span className="navbar-user-name">Alex Johnson</span>
            <span className="navbar-user-role">Administrator</span>
          </div>
        </div>
      </div>
    </header>
  );
}
