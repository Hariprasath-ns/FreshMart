import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import CartSidebar from '../components/CartSidebar';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/authService';

const CATEGORIES = [
    { key: 'FRUITS_VEGETABLES', label: 'Fruits & Veg', emoji: '🥦' },
    { key: 'DAIRY', label: 'Dairy', emoji: '🥛' },
    { key: 'BAKERY', label: 'Bakery', emoji: '🥖' },
    { key: 'BEVERAGES', label: 'Beverages', emoji: '🧃' },
    { key: 'SNACKS', label: 'Snacks', emoji: '🍿' },
    { key: 'MEAT_SEAFOOD', label: 'Meat & Sea', emoji: '🥩' },
    { key: 'FROZEN', label: 'Frozen', emoji: '❄️' },
    { key: 'PERSONAL_CARE', label: 'Personal', emoji: '🧴' },
];

const Home = () => {
    const { user } = useAuth();
    const [featured, setFeatured] = useState([]);
    const [loadingFeatured, setLoadingFeatured] = useState(true);

    useEffect(() => {
        api.get('/api/products/featured')
            .then(res => setFeatured(res.data))
            .catch(() => { })
            .finally(() => setLoadingFeatured(false));
    }, []);

    return (
        <div className="page-wrapper">
            <Navbar />
            <CartSidebar />

            {/* ── Hero ── */}
            <section className="fm-hero">
                <div className="fm-hero-content">
                    <div className="fm-hero-badge">🌿 100% Fresh Produce · Fast Delivery</div>
                    <h1 className="fm-hero-title">
                        Your Neighbourhood<br />
                        <span className="fm-gradient-text">Supermarket Online.</span>
                    </h1>
                    <p className="fm-hero-sub">
                        {user
                            ? `Welcome back, ${user.name}! Shop fresh groceries delivered to your door.`
                            : 'Fresh groceries, unbeatable prices, delivered to your door in under 2 hours.'}
                    </p>
                    <div className="fm-hero-cta">
                        <Link to="/shop" className="btn-fm-primary">
                            Shop Now →
                        </Link>
                        {!user && (
                            <Link to="/signup" className="btn-fm-outline">
                                Create Account
                            </Link>
                        )}
                    </div>
                </div>
                <div className="fm-hero-visual">
                    <img
                        src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=700"
                        alt="Fresh supermarket vegetables"
                        className="fm-hero-img"
                    />
                </div>
            </section>

            {/* ── Trust Badges ── */}
            <section className="fm-trust">
                {[
                    { icon: '🚚', label: 'Free Delivery', sub: 'On orders over ₹500' },
                    { icon: '🌿', label: '100% Fresh', sub: 'Farm to your door' },
                    { icon: '🔒', label: 'Secure Payments', sub: 'JWT-protected accounts' },
                    { icon: '↩️', label: 'Easy Returns', sub: '7-day returns' },
                ].map((b, i) => (
                    <div className="trust-badge" key={i}>
                        <span className="trust-icon">{b.icon}</span>
                        <div>
                            <p className="trust-label">{b.label}</p>
                            <p className="trust-sub">{b.sub}</p>
                        </div>
                    </div>
                ))}
            </section>

            {/* ── Categories ── */}
            <section className="fm-section">
                <div className="fm-section-header">
                    <h2>Shop by Category</h2>
                    <Link to="/shop" className="see-all-link">See all products →</Link>
                </div>
                <div className="category-grid">
                    {CATEGORIES.map(cat => (
                        <Link to={`/shop?category=${cat.key}`} className="category-card" key={cat.key}>
                            <span className="cat-emoji">{cat.emoji}</span>
                            <span className="cat-label">{cat.label}</span>
                        </Link>
                    ))}
                </div>
            </section>

            {/* ── Featured Products ── */}
            <section className="fm-section">
                <div className="fm-section-header">
                    <h2>🌟 Featured Products</h2>
                    <Link to="/shop" className="see-all-link">View all →</Link>
                </div>
                {loadingFeatured ? (
                    <div className="products-loading">
                        {[...Array(4)].map((_, i) => <div className="skeleton-card" key={i} />)}
                    </div>
                ) : (
                    <div className="products-grid">
                        {featured.map(p => <ProductCard key={p.id} product={p} />)}
                    </div>
                )}
            </section>

            {/* ── Promo Banner ── */}
            <section className="fm-promo">
                <div className="promo-content">
                    <h3>🎉 New Members Get 10% Off!</h3>
                    <p>Sign up today and use code <strong>FRESHSTART10</strong> on your first order.</p>
                    {!user && <Link to="/signup" className="btn-fm-primary">Join Now</Link>}
                </div>
            </section>

            <footer className="fm-footer">
                <p>© 2025 FreshMart. Built with React + Spring Boot + MySQL.</p>
            </footer>
        </div>
    );
};

export default Home;
