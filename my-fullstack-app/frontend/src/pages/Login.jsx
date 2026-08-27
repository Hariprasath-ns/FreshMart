import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login as loginService } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import CartSidebar from '../components/CartSidebar';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.email.trim() || !form.password.trim()) {
            setError('Please fill in all fields.');
            return;
        }
        setLoading(true);
        try {
            const { user } = await loginService(form.email, form.password);
            login(user);
            navigate('/');
        } catch (err) {
            const msg = err.response?.data?.message;
            if (err.response?.status === 401) setError('Invalid email or password.');
            else if (msg) setError(msg);
            else if (err.message === 'Network Error') setError('Cannot connect to server. Is the backend running?');
            else setError('Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-wrapper">
            <Navbar />
            <CartSidebar />
            <div className="auth-page">
                <div className="auth-card-fm">
                    <div className="auth-card-fm-header">
                        <span className="auth-brand-icon">🛒</span>
                        <h1>Sign in to FreshMart</h1>
                        <p>Access your account, orders & wishlist</p>
                    </div>

                    {error && <div className="alert-fm alert-error">{error}</div>}

                    <form onSubmit={handleSubmit} className="fm-form" noValidate>
                        <div className="fm-form-group">
                            <label htmlFor="email">Email Address</label>
                            <input id="email" type="email" name="email" placeholder="you@example.com"
                                value={form.email} onChange={handleChange}
                                className={error ? 'input-err' : ''} autoComplete="email" />
                        </div>
                        <div className="fm-form-group">
                            <label htmlFor="password">Password</label>
                            <input id="password" type="password" name="password" placeholder="Your password"
                                value={form.password} onChange={handleChange}
                                className={error ? 'input-err' : ''} autoComplete="current-password" />
                        </div>
                        <button type="submit" className="btn-fm-submit" disabled={loading}>
                            {loading ? <><span className="btn-spinner" /> Signing in…</> : 'Sign In'}
                        </button>
                    </form>

                    <div className="fm-auth-footer">
                        Don't have an account? <Link to="/signup" className="fm-auth-link">Create one →</Link>
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '1.25rem', paddingTop: '1.25rem', borderTop: '1px solid var(--fm-border)' }}>
                        <Link to="/admin-login" className="btn-ghost-sm"
                            style={{ color: 'var(--fm-orange)', fontWeight: 600, display: 'inline-block' }}>
                            Access Admin Portal 🛡️
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
