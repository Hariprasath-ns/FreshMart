import { useCart } from '../context/CartContext';

const CATEGORY_LABELS = {
    FRUITS_VEGETABLES: '🥦 Produce',
    DAIRY: '🥛 Dairy',
    BAKERY: '🥖 Bakery',
    BEVERAGES: '🧃 Beverages',
    SNACKS: '🍿 Snacks',
    MEAT_SEAFOOD: '🥩 Meat & Seafood',
    FROZEN: '❄️ Frozen',
    PERSONAL_CARE: '🧴 Personal Care',
};

const ProductCard = ({ product }) => {
    const { addToCart, cartItems, updateQty } = useCart();
    const inCart = cartItems.find(i => i.id === product.id);
    const discount = product.originalPrice
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : null;

    return (
        <div className="product-card">
            <div className="product-img-wrap">
                <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="product-img"
                    loading="lazy"
                    onError={e => { e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400'; }}
                />
                {discount && <span className="product-badge">{discount}% OFF</span>}
                {product.stock < 20 && product.stock > 0 && (
                    <span className="product-badge badge-low">Low Stock</span>
                )}
            </div>

            <div className="product-body">
                <span className="product-category">{CATEGORY_LABELS[product.category] || product.category}</span>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-desc">{product.description}</p>

                <div className="product-pricing">
                    <span className="product-price">₹{product.price.toFixed(2)}</span>
                    <span className="product-unit">/ {product.unit}</span>
                    {product.originalPrice && (
                        <span className="product-original">₹{product.originalPrice.toFixed(2)}</span>
                    )}
                </div>

                {product.stock === 0 ? (
                    <button className="btn-add-cart" disabled>Out of Stock</button>
                ) : inCart ? (
                    <div className="product-qty-controls">
                        <button onClick={() => updateQty(product.id, inCart.qty - 1)}>-</button>
                        <span>{inCart.qty}</span>
                        <button onClick={() => updateQty(product.id, inCart.qty + 1)}>+</button>
                    </div>
                ) : (
                    <button
                        className="btn-add-cart"
                        onClick={() => addToCart(product)}
                    >
                        + Add to Cart
                    </button>
                )}
            </div>
        </div>
    );
};

export default ProductCard;
