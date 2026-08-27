import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const CartSidebar = () => {
    const { cartItems, cartOpen, setCartOpen, updateQty, removeFromCart, clearCart, totalItems, totalPrice } = useCart();

    if (!cartOpen) return null;

    return (
        <>
            <div className="cart-overlay" onClick={() => setCartOpen(false)} />
            <aside className="cart-sidebar">
                <div className="cart-sidebar-header">
                    <h2>🛒 Your Cart <span className="cart-count">({totalItems})</span></h2>
                    <button className="cart-close-btn" onClick={() => setCartOpen(false)}>✕</button>
                </div>

                {cartItems.length === 0 ? (
                    <div className="cart-empty">
                        <div className="cart-empty-icon">🛒</div>
                        <p>Your cart is empty</p>
                        <small>Add some fresh products!</small>
                    </div>
                ) : (
                    <>
                        <div className="cart-items">
                            {cartItems.map(item => (
                                <div className="cart-item" key={item.id}>
                                    <img
                                        src={item.imageUrl}
                                        alt={item.name}
                                        className="cart-item-img"
                                        onError={e => { e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=100'; }}
                                    />
                                    <div className="cart-item-info">
                                        <p className="cart-item-name">{item.name}</p>
                                        <p className="cart-item-price">₹{item.price.toFixed(2)} / {item.unit}</p>
                                        <div className="cart-item-qty">
                                            <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                                            <span>{item.qty}</span>
                                            <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                                        </div>
                                    </div>
                                    <div className="cart-item-right">
                                        <p className="cart-item-subtotal">₹{(item.price * item.qty).toFixed(2)}</p>
                                        <button className="cart-remove-btn" onClick={() => removeFromCart(item.id)}>✕</button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="cart-footer">
                            <button className="btn-clear-cart" onClick={clearCart}>Clear Cart</button>
                            <div className="cart-total">
                                <span>Total</span>
                                <strong>₹{totalPrice.toFixed(2)}</strong>
                            </div>
                            <Link to="/checkout" className="btn-checkout" style={{ display: 'inline-block', textAlign: 'center', boxSizing: 'border-box', textDecoration: 'none' }} onClick={() => setCartOpen(false)}>
                                Proceed to Checkout →
                            </Link>
                        </div>
                    </>
                )}
            </aside>
        </>
    );
};

export default CartSidebar;
