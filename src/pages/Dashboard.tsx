import { lazy, Suspense } from 'react';
import { ShoppingBag, Users, DollarSign, TrendingUp } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { salesData } from '../data/mockData';
import StatCard from '../components/StatCard';

const AreaChart = lazy(() =>
  import('recharts').then(m => ({ default: m.AreaChart }))
);
const BarChart = lazy(() =>
  import('recharts').then(m => ({ default: m.BarChart }))
);
import {
  Area, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts';

function ChartFallback() {
  return <div className="chart-skeleton" />;
}

export default function Dashboard() {
  const { products, users } = useStore();

  const totalRevenue = products.reduce((sum, p) => sum + p.price, 0);
  const availableCount = products.filter(p => p.status === 'available').length;

  const stats = [
    { title: 'Total Orders', value: '1,284', icon: <ShoppingBag size={20} color="white" />, color: '#6366f1', trend: '12% this month', trendUp: true },
    { title: 'Total Users', value: users.length, icon: <Users size={20} color="white" />, color: '#8b5cf6', trend: '5 new this week', trendUp: true },
    { title: 'Revenue', value: `$${totalRevenue.toLocaleString()}`, icon: <DollarSign size={20} color="white" />, color: '#10b981', trend: '8.2% vs last month', trendUp: true },
    { title: 'Products', value: `${availableCount}/${products.length}`, icon: <TrendingUp size={20} color="white" />, color: '#f59e0b', trend: `${products.length - availableCount} out of stock`, trendUp: false },
  ];

  const recentProducts = products.slice(0, 5);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Welcome back, here's what's happening</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((s, i) => (
          <StatCard key={i} {...s} />
        ))}
      </div>

      {/* Charts */}
      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">Monthly Sales</h3>
            <span className="chart-badge">Last 8 months</span>
          </div>
          <Suspense fallback={<ChartFallback />}>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)' }} />
                <Area type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={2} fill="url(#salesGrad)" name="Sales" />
              </AreaChart>
            </ResponsiveContainer>
          </Suspense>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">Orders Overview</h3>
            <span className="chart-badge">Last 8 months</span>
          </div>
          <Suspense fallback={<ChartFallback />}>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)' }} />
                <Bar dataKey="orders" fill="#8b5cf6" radius={[6, 6, 0, 0]} name="Orders" />
              </BarChart>
            </ResponsiveContainer>
          </Suspense>
        </div>
      </div>

      {/* Recent Products */}
      <div className="chart-card">
        <div className="chart-header">
          <h3 className="chart-title">Recent Products</h3>
        </div>
        <div className="recent-products">
          {recentProducts.map(p => (
            <div key={p.id} className="recent-product-row">
              <img src={p.image} alt={p.name} className="recent-product-img" loading="lazy" />
              <div className="recent-product-info">
                <span className="recent-product-name">{p.name}</span>
                <span className="recent-product-cat">{p.category}</span>
              </div>
              <span className="recent-product-price">${p.price}</span>
              <span className={`badge ${p.status === 'available' ? 'badge-available' : 'badge-unavailable'}`}>
                {p.status === 'available' ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
