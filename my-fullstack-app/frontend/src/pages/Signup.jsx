import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signup as signupService, login as loginService } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import CartSidebar from '../components/CartSidebar';

const Signup = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: '' });
        setServerError('');
    };

    const validate = () => {
        const errs = {};
        if (!form.name.trim()) errs.name = 'Name is required.';
        if (!form.email.trim()) errs.email = 'Email is required.';
        else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email.';
        if (!form.password) errs.password = 'Password is required.';
        else if (form.password.length < 8) errs.password = 'Minimum 8 characters.';
        if (!form.confirmPassword) errs.confirmPassword = 'Please confirm your password.';
        else if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match.';
        return errs;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const v = validate();
        if (Object.keys(v).length) { setErrors(v); return; }
        setLoading(true);
        try {
            await signupService(form.name, form.email, form.password);
            const { user } = await loginService(form.email, form.password);
            login(user);
            navigate('/');
        } catch (err) {
            const msg = err.response?.data?.message;
            if (err.response?.status === 409) setServerError('This email is already registered.');
            else if (msg) setServerError(msg);
            else if (err.message === 'Network Error') setServerError('Cannot connect to server. Is the backend running?');
            else setServerError('Registration failed. Please try again.');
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
                        <h1>Create Your Account</h1>
                        <p>Join FreshMart and start shopping fresh</p>
                    </div>

                    {serverError && <div className="alert-fm alert-error">{serverError}</div>}

                    <form onSubmit={handleSubmit} className="fm-form" noValidate>
                        {[
                            { id: 'name', label: 'Full Name', type: 'text', placeholder: 'John Doe', autoComplete: 'name' },
                            { id: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com', autoComplete: 'email' },
                            { id: 'password', label: 'Password', type: 'password', placeholder: 'Min. 8 characters', autoComplete: 'new-password' },
                            { id: 'confirmPassword', label: 'Confirm Password', type: 'password', placeholder: 'Repeat password', autoComplete: 'new-password' },
                        ].map(f => (
                            <div className="fm-form-group" key={f.id}>
                                <label htmlFor={f.id}>{f.label}</label>
                                <input id={f.id} type={f.type} name={f.id} placeholder={f.placeholder}
                                    value={form[f.id]} onChange={handleChange}
                                    className={errors[f.id] ? 'input-err' : ''} autoComplete={f.autoComplete} />
                                {errors[f.id] && <span className="fm-field-error">{errors[f.id]}</span>}
                            </div>
                        ))}

                        <button type="submit" className="btn-fm-submit" disabled={loading}>
                            {loading ? <><span className="btn-spinner" /> Creating Account…</> : 'Create Account'}
                        </button>
                    </form>

                    <div className="fm-auth-footer">
                        Already have an account? <Link to="/login" className="fm-auth-link">Sign in →</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
