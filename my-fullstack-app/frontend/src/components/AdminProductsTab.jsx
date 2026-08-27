import { useState, useEffect } from 'react';
import api from '../services/authService';
import { createProduct, updateProduct, deleteProduct } from '../services/adminService';

const AdminProductsTab = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [msg, setMsg] = useState({ type: '', text: '' });

    // Modal & Form State
    const [editingProduct, setEditingProduct] = useState(null);
    const [formData, setFormData] = useState({
        name: '', description: '', price: '', originalPrice: '',
        imageUrl: '', category: 'FRUITS', stock: '100', unit: '1kg', featured: false
    });

    const categories = ['FRUITS', 'BAKERY', 'MEAT', 'BEVERAGES', 'DAIRY', 'VEGETABLES', 'PERSONAL_CARE', 'HOUSEHOLD'];

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const { data } = await api.get('/api/products');
            setProducts(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
        setFormData({
            ...product
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancelEdit = () => {
        setEditingProduct(null);
        setFormData({ name: '', description: '', price: '', originalPrice: '', imageUrl: '', category: 'FRUITS', stock: '100', unit: '1kg', featured: false });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMsg({ type: '', text: '' });

        try {
            const dataToSave = {
                ...formData,
                price: parseFloat(formData.price),
                originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : null,
                stock: parseInt(formData.stock),
            };

            if (editingProduct) {
                await updateProduct(editingProduct.id, dataToSave);
                setMsg({ type: 'success', text: 'Product updated successfully!' });
            } else {
                await createProduct(dataToSave);
                setMsg({ type: 'success', text: 'Product created successfully!' });
            }

            handleCancelEdit();
            fetchProducts();
            setTimeout(() => setMsg({ type: '', text: '' }), 3000);
        } catch (err) {
            setMsg({ type: 'error', text: err.response?.data?.message || 'Failed to save product' });
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to permanently delete this product?")) return;
        try {
            await deleteProduct(id);
            fetchProducts();
        } catch (err) {
            alert('Failed to delete product');
        }
    };

    return (
        <div className="admin-grid" style={{ gridTemplateColumns: 'minmax(350px, 1fr) 2fr' }}>
            <div className="admin-card">
                <h3>{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
                {msg.text && (
                    <div className={`admin-alert ${msg.type === 'error' ? 'alert-error' : 'alert-success'}`}>
                        {msg.text}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="fm-form mt-3" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <div className="fm-form-group" style={{ marginBottom: 0 }}>
                        <label>Product Name</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                    </div>

                    <div className="fm-form-group" style={{ marginBottom: 0 }}>
                        <label>Image URL</label>
                        <input type="text" name="imageUrl" value={formData.imageUrl} onChange={handleChange} required />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="fm-form-group" style={{ marginBottom: 0 }}>
                            <label>Current Price ($)</label>
                            <input type="number" step="0.01" name="price" value={formData.price} onChange={handleChange} required />
                        </div>
                        <div className="fm-form-group" style={{ marginBottom: 0 }}>
                            <label>Original Price (Optional)</label>
                            <input type="number" step="0.01" name="originalPrice" value={formData.originalPrice} onChange={handleChange} />
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="fm-form-group" style={{ marginBottom: 0 }}>
                            <label>Stock Quantity</label>
                            <input type="number" name="stock" value={formData.stock} onChange={handleChange} required />
                        </div>
                        <div className="fm-form-group" style={{ marginBottom: 0 }}>
                            <label>Unit (e.g., 1kg, 1ea)</label>
                            <input type="text" name="unit" value={formData.unit} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="fm-form-group" style={{ marginBottom: 0 }}>
                        <label>Category</label>
                        <select name="category" value={formData.category} onChange={handleChange}
                            style={{ width: '100%', padding: '0.65rem 1rem', border: '1.5px solid var(--fm-border)', borderRadius: 'var(--fm-radius-sm)', fontFamily: 'var(--font)' }}>
                            {categories.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>

                    <div className="fm-form-group">
                        <label>Description</label>
                        <textarea name="description" value={formData.description} onChange={handleChange} rows="3" required
                            style={{ width: '100%', padding: '0.65rem 1rem', border: '1.5px solid var(--fm-border)', borderRadius: 'var(--fm-radius-sm)', fontFamily: 'var(--font)', resize: 'vertical' }} />
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                        <input type="checkbox" id="featured" name="featured" checked={formData.featured} onChange={handleChange} style={{ width: 'auto' }} />
                        <label htmlFor="featured" style={{ margin: 0, fontWeight: 600 }}>Featured Product</label>
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        {editingProduct && (
                            <button type="button" onClick={handleCancelEdit} className="btn-fm-submit" style={{ flex: 1, backgroundColor: 'var(--fm-text-secondary)' }}>
                                Cancel
                            </button>
                        )}
                        <button type="submit" className="btn-fm-submit" style={{ flex: 3 }}>
                            {editingProduct ? 'Save Changes' : 'Create Product'}
                        </button>
                    </div>
                </form>
            </div>

            <div className="admin-card">
                <h3>Catalog Products ({products.length})</h3>
                {loading ? (
                    <p>Loading products...</p>
                ) : (
                    <div className="table-responsive">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Image</th>
                                    <th>Name</th>
                                    <th>Price</th>
                                    <th>Category</th>
                                    <th>Stock</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map(p => (
                                    <tr key={p.id}>
                                        <td>
                                            <img src={p.imageUrl} alt={p.name} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                                        </td>
                                        <td style={{ fontWeight: 600 }}>{p.name} {p.featured && <span style={{ color: 'var(--fm-orange)' }}>★</span>}</td>
                                        <td>${p.price.toFixed(2)}</td>
                                        <td><span className="role-badge role-user">{p.category}</span></td>
                                        <td>{p.stock}</td>
                                        <td>
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <button className="btn-delete" style={{ color: 'var(--fm-green)', borderColor: 'var(--fm-green)' }} onClick={() => handleEdit(p)}>
                                                    Edit
                                                </button>
                                                <button className="btn-delete" onClick={() => handleDelete(p.id)}>
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminProductsTab;
