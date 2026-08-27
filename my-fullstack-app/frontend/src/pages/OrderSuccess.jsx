import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const OrderSuccess = () => {
    const navigate = useNavigate();

    return (
        <div className="page-wrapper">
            <Navbar />
            <div className="success-container">
                <div className="success-icon">🎉</div>
                <h1 className="success-title">Order Placed Successfully!</h1>
                <p className="success-subtitle">
                    Thank you for shopping at FreshMart! Your groceries are being packed and will be delivered shortly.
                </p>
                <div className="success-order-id">
                    Order ID: <strong>#FM-{Math.floor(100000 + Math.random() * 900000)}</strong>
                </div>
                <button className="btn-fm-primary mt-4" onClick={() => navigate('/shop')}>
                    Continue Shopping
                </button>
            </div>
        </div>
    );
};

export default OrderSuccess;
