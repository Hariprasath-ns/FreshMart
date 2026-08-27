import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login as loginService } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

const AdminLogin = () => {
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

            // Validate admin credentials post-authentication
            if (user.role !== 'ADMIN') {
                setError('Access Denied. You do not have permissions for the Admin Portal.');
                return;
            }

            login(user);
            navigate('/admin');
        } catch (err) {
            const msg = err.response?.data?.message;
            if (err.response?.status === 401) setError('Invalid admin email or password.');
            else if (msg) setError(msg);
            else setError('Failed to login to admin portal.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-wrapper" style={{ background: '#111827' }}>
            <Navbar />
            <div className="auth-page" style={{ background: '#111827' }}>
                <div className="auth-card-fm" style={{ borderTop: '4px solid var(--fm-orange)' }}>
                    <div className="auth-card-fm-header">
                        <span className="auth-brand-icon" style={{ filter: 'grayscale(100%)' }}>🛡️</span>
                        <h1 style={{ color: 'var(--fm-orange)' }}>Admin Portal</h1>
                        <p>Secure authentication block</p>
                    </div>

                    {error && <div className="alert-fm alert-error">{error}</div>}

                    <form onSubmit={handleSubmit} className="fm-form" noValidate>
                        <div className="fm-form-group">
                            <label htmlFor="email">Administrator Email</label>
                            <input id="email" type="email" name="email"
                                value={form.email} onChange={handleChange}
                                className={error ? 'input-err' : ''} />
                        </div>
                        <div className="fm-form-group">
                            <label htmlFor="password">Secure Password</label>
                            <input id="password" type="password" name="password"
                                value={form.password} onChange={handleChange}
                                className={error ? 'input-err' : ''} />
                        </div>
                        <button type="submit" className="btn-fm-submit" style={{ backgroundColor: 'var(--fm-text)', border: '1.5px solid #374151' }} disabled={loading}>
                            {loading ? <><span className="btn-spinner" /> Authenticating…</> : 'Access Dashboard'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;
