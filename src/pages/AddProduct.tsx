import { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import ImageUploadZone from '../components/ImageUploadZone';
import type { Product } from '../types';

interface FormState {
  name: string;
  price: string;
  description: string;
  status: 'available' | 'unavailable';
  image: string;
  category: string;
  stock: string;
  rating: string;
}

interface FormErrors {
  name?: string;
  price?: string;
  description?: string;
  category?: string;
  stock?: string;
}

const INITIAL_FORM: FormState = {
  name: '', price: '', description: '',
  status: 'available', image: '',
  category: '', stock: '', rating: '4.0',
};

const CATEGORIES = ['Audio', 'Wearables', 'Peripherals', 'Displays', 'Storage', 'Accessories', 'Furniture', 'Other'];

export default function AddProduct() {
  const { products, addProduct, editProduct } = useStore();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('edit');
  const isEditMode = !!editId;

  const productToEdit = isEditMode
    ? products.find(p => p.id === Number(editId))
    : null;

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (productToEdit) {
      setForm({
        name: productToEdit.name,
        price: String(productToEdit.price),
        description: productToEdit.description,
        status: productToEdit.status,
        image: productToEdit.image,
        category: productToEdit.category,
        stock: String(productToEdit.stock),
        rating: String(productToEdit.rating),
      });
    }
  }, [productToEdit]);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  }

  function validate(): FormErrors {
    const errs: FormErrors = {};
    if (!form.name.trim()) errs.name = 'Product name is required';
    if (!form.price || isNaN(Number(form.price)) || Number(form.price) <= 0)
      errs.price = 'Please enter a valid price';
    if (!form.description.trim()) errs.description = 'Description is required';
    if (!form.category) errs.category = 'Please select a category';
    if (!form.stock || isNaN(Number(form.stock)) || Number(form.stock) < 0)
      errs.stock = 'Please enter valid stock quantity';
    return errs;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const productData: Omit<Product, 'id'> = {
      name: form.name.trim(),
      price: Number(form.price),
      description: form.description.trim(),
      status: form.status,
      image: form.image || `https://picsum.photos/seed/${Date.now()}/300/300`,
      category: form.category,
      stock: Number(form.stock),
      rating: Number(form.rating),
    };

    if (isEditMode && productToEdit) {
      editProduct({ ...productData, id: productToEdit.id });
    } else {
      addProduct(productData);
    }

    setSuccess(true);
    setTimeout(() => navigate('/products'), 1800);
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <button className="back-btn" onClick={() => navigate('/products')}>
            <ArrowLeft size={16} /> Back to Products
          </button>
          <h1 className="page-title">{isEditMode ? 'Edit Product' : 'Add New Product'}</h1>
          <p className="page-subtitle">{isEditMode ? 'Update product information' : 'Fill in the details to add a new product'}</p>
        </div>
      </div>

      {success && (
        <div className="success-banner">
          <CheckCircle size={20} />
          <span>Product {isEditMode ? 'updated' : 'added'} successfully! Redirecting...</span>
        </div>
      )}

      <div className="form-grid">
        {/* Left column */}
        <div className="form-card">
          <h3 className="form-section-title">Product Information</h3>

          <form onSubmit={handleSubmit} id="product-form">
            <div className="form-group">
              <label className="form-label">Product Name <span className="required">*</span></label>
              <input
                className={`form-input ${errors.name ? 'error' : ''}`}
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Wireless Headphones Pro"
              />
              {errors.name && <p className="error-text">{errors.name}</p>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Price ($) <span className="required">*</span></label>
                <input
                  className={`form-input ${errors.price ? 'error' : ''}`}
                  name="price"
                  type="number"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="99"
                  min="0"
                />
                {errors.price && <p className="error-text">{errors.price}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">Stock Quantity <span className="required">*</span></label>
                <input
                  className={`form-input ${errors.stock ? 'error' : ''}`}
                  name="stock"
                  type="number"
                  value={form.stock}
                  onChange={handleChange}
                  placeholder="0"
                  min="0"
                />
                {errors.stock && <p className="error-text">{errors.stock}</p>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Category <span className="required">*</span></label>
                <select
                  className={`form-input ${errors.category ? 'error' : ''}`}
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                >
                  <option value="">Select category</option>
                  {CATEGORIES.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {errors.category && <p className="error-text">{errors.category}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">Availability</label>
                <select
                  className="form-input"
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option value="available">In Stock</option>
                  <option value="unavailable">Out of Stock</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Description <span className="required">*</span></label>
              <textarea
                className={`form-input ${errors.description ? 'error' : ''}`}
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe your product..."
                rows={4}
              />
              {errors.description && <p className="error-text">{errors.description}</p>}
            </div>

            <div className="form-actions">
              <button type="button" className="btn btn-ghost" onClick={() => navigate('/products')}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {isEditMode ? 'Save Changes' : 'Add Product'}
              </button>
            </div>
          </form>
        </div>

        {/* Right column - Image Upload */}
        <div className="form-card">
          <h3 className="form-section-title">Product Image</h3>
          <ImageUploadZone
            value={form.image}
            onChange={url => setForm(prev => ({ ...prev, image: url }))}
            onClear={() => setForm(prev => ({ ...prev, image: '' }))}
          />
          <p className="upload-hint">
            Drag & drop an image, or click to browse.<br />
            Supports PNG, JPG, WEBP.
          </p>
        </div>
      </div>
    </div>
  );
}
