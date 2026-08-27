import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import CartSidebar from '../components/CartSidebar';
import ProductCard from '../components/ProductCard';
import api from '../services/authService';

const ALL_CATEGORIES = [
    { key: '', label: 'All Products', emoji: '🛒' },
    { key: 'FRUITS_VEGETABLES', label: 'Fruits & Veg', emoji: '🥦' },
    { key: 'DAIRY', label: 'Dairy', emoji: '🥛' },
    { key: 'BAKERY', label: 'Bakery', emoji: '🥖' },
    { key: 'BEVERAGES', label: 'Beverages', emoji: '🧃' },
    { key: 'SNACKS', label: 'Snacks', emoji: '🍿' },
    { key: 'MEAT_SEAFOOD', label: 'Meat & Seafood', emoji: '🥩' },
    { key: 'FROZEN', label: 'Frozen', emoji: '❄️' },
    { key: 'PERSONAL_CARE', label: 'Personal Care', emoji: '🧴' },
];

const Shop = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const initCategory = searchParams.get('category') || '';

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [activeCategory, setActiveCategory] = useState(initCategory);
    const [search, setSearch] = useState('');
    const [searchInput, setSearchInput] = useState('');

    const fetchProducts = (category, searchQuery) => {
        setLoading(true);
        setError('');
        const params = {};
        if (category) params.category = category;
        if (searchQuery) params.search = searchQuery;
        api.get('/api/products', { params })
            .then(res => setProducts(res.data))
            .catch(() => setError('Failed to load products. Is the backend running?'))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchProducts(activeCategory, search);
    }, [activeCategory, search]);

    const handleCategoryClick = (key) => {
        setActiveCategory(key);
        setSearch('');
        setSearchInput('');
        const params = key ? { category: key } : {};
        setSearchParams(params);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        setSearch(searchInput.trim());
        setActiveCategory('');
        setSearchParams({});
    };

    return (
        <div className="page-wrapper">
            <Navbar />
            <CartSidebar />

            <div className="shop-layout">
                {/* ── Sidebar Filters ── */}
                <aside className="shop-sidebar">
                    <h3 className="filter-title">Categories</h3>
                    {ALL_CATEGORIES.map(cat => (
                        <button
                            key={cat.key}
                            className={`filter-btn ${activeCategory === cat.key ? 'active' : ''}`}
                            onClick={() => handleCategoryClick(cat.key)}
                        >
                            <span>{cat.emoji}</span> {cat.label}
                        </button>
                    ))}
                </aside>

                {/* ── Product Area ── */}
                <main className="shop-main">
                    {/* Search bar */}
                    <form className="shop-search-form" onSubmit={handleSearch}>
                        <input
                            type="text"
                            placeholder="Search products…"
                            value={searchInput}
                            onChange={e => setSearchInput(e.target.value)}
                            className="shop-search-input"
                        />
                        <button type="submit" className="shop-search-btn">🔍 Search</button>
                        {(search || activeCategory) && (
                            <button type="button" className="shop-clear-btn"
                                onClick={() => { handleCategoryClick(''); setSearchInput(''); }}>
                                Clear
                            </button>
                        )}
                    </form>

                    <div className="shop-results-header">
                        <p className="results-count">
                            {loading ? 'Loading…' : `${products.length} products`}
                            {search ? ` for "${search}"` : activeCategory ? ` in ${ALL_CATEGORIES.find(c => c.key === activeCategory)?.label}` : ''}
                        </p>
                    </div>

                    {error && <div className="shop-error">{error}</div>}

                    {loading ? (
                        <div className="products-grid">
                            {[...Array(8)].map((_, i) => <div className="skeleton-card" key={i} />)}
                        </div>
                    ) : products.length === 0 ? (
                        <div className="shop-empty">
                            <p>😕 No products found.</p>
                            <small>Try a different category or search term.</small>
                        </div>
                    ) : (
                        <div className="products-grid">
                            {products.map(p => <ProductCard key={p.id} product={p} />)}
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default Shop;
