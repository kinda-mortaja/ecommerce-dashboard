import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pencil, Trash2, PlusCircle, Search, Filter } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useDebounce } from '../hooks/useDebounce';
import LazyImage from '../components/LazyImage';
import ConfirmModal from '../components/ConfirmModal';

const ITEMS_PER_PAGE = 6;

type StatusFilter = 'all' | 'available' | 'unavailable';
type PriceFilter = 'all' | 'low' | 'mid' | 'high';

export default function Products() {
  const { products, deleteProduct } = useStore();
  const navigate = useNavigate();

  const [searchRaw, setSearchRaw] = useState('');
  const search = useDebounce(searchRaw, 250);
  const [filterStatus, setFilterStatus] = useState<StatusFilter>('all');
  const [filterPrice, setFilterPrice] = useState<PriceFilter>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const filtered = useMemo(() => {
    return products.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase());
      const matchStatus = filterStatus === 'all' || p.status === filterStatus;
      const matchPrice =
        filterPrice === 'all' ? true :
        filterPrice === 'low' ? p.price < 100 :
        filterPrice === 'mid' ? p.price >= 100 && p.price <= 300 :
        p.price > 300;
      return matchSearch && matchStatus && matchPrice;
    });
  }, [products, search, filterStatus, filterPrice]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  function handleSearch(val: string) {
    setSearchRaw(val);
    setCurrentPage(1);
  }

  function handleFilter(type: 'status' | 'price', val: string) {
    if (type === 'status') setFilterStatus(val as StatusFilter);
    else setFilterPrice(val as PriceFilter);
    setCurrentPage(1);
  }

  function confirmDelete() {
    if (deleteId !== null) {
      deleteProduct(deleteId);
      setDeleteId(null);
    }
  }

  return (
    <div className="page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Products</h1>
          <p className="page-subtitle">{products.length} total products</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/add-product')}>
          <PlusCircle size={16} />
          Add Product
        </button>
      </div>

      {/* Filters */}
      <div className="filters-bar">
        <div className="search-wrap">
          <Search size={16} className="search-icon-inner" />
          <input
            className="search-input"
            placeholder="Search by name or category..."
            value={searchRaw}
            onChange={e => handleSearch(e.target.value)}
          />
        </div>
        <div className="filter-group">
          <Filter size={15} className="filter-icon" />
          <select
            className="filter-select"
            value={filterStatus}
            onChange={e => handleFilter('status', e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="available">In Stock</option>
            <option value="unavailable">Out of Stock</option>
          </select>
          <select
            className="filter-select"
            value={filterPrice}
            onChange={e => handleFilter('price', e.target.value)}
          >
            <option value="all">All Prices</option>
            <option value="low">Under $100</option>
            <option value="mid">$100 – $300</option>
            <option value="high">Over $300</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={6}>
                  <div className="empty-state">
                    <Search size={36} />
                    <p>No products found</p>
                    <span>Try adjusting your search or filters</span>
                  </div>
                </td>
              </tr>
            ) : (
              paginated.map(product => (
                <tr key={product.id}>
                  <td>
                    <div className="product-cell">
                      <LazyImage
                        src={product.image}
                        alt={product.name}
                        style={{ width: 48, height: 48, borderRadius: 8 }}
                      />
                      <div>
                        <div className="product-name">{product.name}</div>
                        <div className="product-desc">{product.description}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="category-tag">{product.category}</span>
                  </td>
                  <td className="price-cell">${product.price}</td>
                  <td>
                    <span className={`stock-indicator ${product.stock > 0 ? 'in-stock' : 'no-stock'}`}>
                      {product.stock > 0 ? product.stock : '—'}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${product.status === 'available' ? 'badge-available' : 'badge-unavailable'}`}>
                      {product.status === 'available' ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </td>
                  <td>
                    <div className="action-btns">
                      <button
                        className="btn btn-edit"
                        onClick={() => navigate(`/add-product?edit=${product.id}`)}
                      >
                        <Pencil size={14} /> Edit
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => setDeleteId(product.id)}
                      >
                        <Trash2 size={14} /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="page-btn"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(p => p - 1)}
          >
            ‹ Prev
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              className={`page-btn ${currentPage === page ? 'active' : ''}`}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}
          <button
            className="page-btn"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(p => p + 1)}
          >
            Next ›
          </button>
        </div>
      )}

      {/* Delete Modal */}
      {deleteId !== null && (
        <ConfirmModal
          title="Delete Product"
          message="Are you sure you want to delete this product? This action cannot be undone."
          onConfirm={confirmDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  );
}
