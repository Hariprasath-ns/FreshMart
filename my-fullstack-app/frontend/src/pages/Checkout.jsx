import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Navbar from '../components/Navbar';

const Checkout = () => {
    const { cartItems, totalPrice, clearCart } = useCart();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const deliveryFee = 50;
    const grandTotal = totalPrice + deliveryFee;

    const handleCheckout = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call and payment processing
        setTimeout(() => {
            clearCart();
            setLoading(false);
            navigate('/order-success');
        }, 1500);
    };

    if (cartItems.length === 0) {
        return (
            <div className="page-wrapper">
                <Navbar />
                <div className="checkout-empty">
                    <h2>Your cart is empty!</h2>
                    <button className="btn-fm-primary" onClick={() => navigate('/shop')}>Go back to Shop</button>
                </div>
            </div>
        );
    }

    return (
        <div className="page-wrapper">
            <Navbar />
            <div className="checkout-container">
                <div className="checkout-left">
                    <h2>Delivery Details</h2>
                    <form onSubmit={handleCheckout} className="checkout-form">
                        <div className="form-group">
                            <label>Full Name</label>
                            <input type="text" required placeholder="John Doe" />
                        </div>
                        <div className="form-group">
                            <label>Delivery Address</label>
                            <textarea required placeholder="123 Fresh Avenue, Grocery City" rows="3"></textarea>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label>City</label>
                                <input type="text" required placeholder="New York" />
                            </div>
                            <div className="form-group">
                                <label>Postal Code</label>
                                <input type="text" required placeholder="10001" />
                            </div>
                        </div>

                        <h2 className="mt-4">Payment Method</h2>
                        <div className="payment-options">
                            <label className="payment-option">
                                <input type="radio" name="payment" required defaultChecked />
                                <span>Credit / Debit Card</span>
                            </label>
                            <label className="payment-option">
                                <input type="radio" name="payment" required />
                                <span>Cash on Delivery</span>
                            </label>
                        </div>

                        <div className="form-group mt-3">
                            <label>Card Number (Simulation)</label>
                            <input type="text" placeholder="1234 5678 9101 1121" />
                        </div>

                        <button type="submit" className="btn-fm-primary checkout-submit-btn" disabled={loading}>
                            {loading ? 'Processing Order...' : `Pay ₹${grandTotal.toFixed(2)}`}
                        </button>
                    </form>
                </div>

                <div className="checkout-right">
                    <h2>Order Summary</h2>
                    <div className="order-summary-box">
                        <div className="summary-items">
                            {cartItems.map((item) => (
                                <div className="summary-item" key={item.id}>
                                    <span>{item.qty}x {item.name}</span>
                                    <span>₹{(item.price * item.qty).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                        <div className="summary-totals">
                            <div className="summary-row">
                                <span>Subtotal</span>
                                <span>₹{totalPrice.toFixed(2)}</span>
                            </div>
                            <div className="summary-row">
                                <span>Delivery Fee</span>
                                <span>₹{deliveryFee.toFixed(2)}</span>
                            </div>
                            <div className="summary-row grand-total">
                                <span>Grand Total</span>
                                <span>₹{grandTotal.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
