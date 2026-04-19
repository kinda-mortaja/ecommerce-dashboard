import { useState, useMemo } from 'react';
import { Search, Shield, User as UserIcon } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useDebounce } from '../hooks/useDebounce';

export default function Users() {
  const { users, changeUserRole } = useStore();
  const [searchRaw, setSearchRaw] = useState('');
  const search = useDebounce(searchRaw, 250);
  const [roleFilter, setRoleFilter] = useState<'all' | 'admin' | 'user'>('all');

  const filtered = useMemo(() => {
    return users.filter(u => {
      const matchSearch =
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase());
      const matchRole = roleFilter === 'all' || u.role === roleFilter;
      return matchSearch && matchRole;
    });
  }, [users, search, roleFilter]);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Users</h1>
          <p className="page-subtitle">{users.length} registered users</p>
        </div>
      </div>

      <div className="filters-bar">
        <div className="search-wrap">
          <Search size={16} className="search-icon-inner" />
          <input
            className="search-input"
            placeholder="Search by name or email..."
            value={searchRaw}
            onChange={e => setSearchRaw(e.target.value)}
          />
        </div>
        <select
          className="filter-select"
          value={roleFilter}
          onChange={e => setRoleFilter(e.target.value as 'all' | 'admin' | 'user')}
        >
          <option value="all">All Roles</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
        </select>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Joined</th>
              <th>Status</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5}>
                  <div className="empty-state">
                    <Search size={36} />
                    <p>No users found</p>
                  </div>
                </td>
              </tr>
            ) : (
              filtered.map(user => (
                <tr key={user.id}>
                  <td>
                    <div className="user-cell">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="user-avatar"
                        loading="lazy"
                      />
                      <span className="user-name">{user.name}</span>
                    </div>
                  </td>
                  <td className="user-email">{user.email}</td>
                  <td className="user-date">{user.joinedAt}</td>
                  <td>
                    <span className={`status-dot ${user.status}`}>
                      {user.status}
                    </span>
                  </td>
                  <td>
                    <select
                      className={`role-select ${user.role}`}
                      value={user.role}
                      onChange={e =>
                        changeUserRole(user.id, e.target.value as 'admin' | 'user')
                      }
                    >
                      <option value="admin">Admin</option>
                      <option value="user">User</option>
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Summary cards */}
      <div className="user-summary">
        <div className="summary-card">
          <Shield size={20} className="summary-icon admin-icon" />
          <div>
            <p className="summary-label">Admins</p>
            <p className="summary-value">{users.filter(u => u.role === 'admin').length}</p>
          </div>
        </div>
        <div className="summary-card">
          <UserIcon size={20} className="summary-icon user-icon" />
          <div>
            <p className="summary-label">Regular Users</p>
            <p className="summary-value">{users.filter(u => u.role === 'user').length}</p>
          </div>
        </div>
        <div className="summary-card">
          <div className="dot active-dot" />
          <div>
            <p className="summary-label">Active</p>
            <p className="summary-value">{users.filter(u => u.status === 'active').length}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
