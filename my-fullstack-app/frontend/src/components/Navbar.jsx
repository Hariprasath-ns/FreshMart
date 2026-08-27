import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { totalItems, setCartOpen } = useCart();
    const navigate = useNavigate();

    const handleLogout = () => { logout(); navigate('/'); };

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">
                <span className="brand-logo">🛒</span>
                <span className="brand-name">Fresh<span className="brand-accent">Mart</span></span>
            </Link>

            <div className="navbar-links">
                <Link to="/" className="nav-link">Home</Link>
                <Link to="/shop" className="nav-link">Shop</Link>
                {user && user.role === 'ADMIN' && (
                    <Link to="/admin" className="nav-link" style={{ color: 'var(--fm-orange)', fontWeight: '700' }}>Admin Panel</Link>
                )}
            </div>

            <form className="navbar-search" onSubmit={(e) => { e.preventDefault(); navigate(`/shop?search=${e.target.search.value}`) }}>
                <span className="search-icon">🔍</span>
                <input type="text" name="search" placeholder="Search for groceries, beverages, snacks..." className="search-input" />
                <button type="submit" className="search-btn">Search</button>
            </form>

            <div className="navbar-actions">
                <button className="cart-btn" onClick={() => setCartOpen(true)} aria-label="Open cart">
                    <span className="cart-icon">🛒</span>
                    <span className="cart-label">Cart</span>
                    {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
                </button>

                {user ? (
                    <div className="nav-user">
                        <span className="nav-avatar">{user.name.charAt(0).toUpperCase()}</span>
                        <span className="nav-username">{user.name.split(' ')[0]}</span>
                        <button className="btn btn-outline-sm" onClick={handleLogout}>Logout</button>
                    </div>
                ) : (
                    <div className="nav-auth">
                        <Link to="/login" className="btn btn-ghost-sm">Login</Link>
                        <Link to="/signup" className="btn btn-primary-sm">Sign Up</Link>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
