import { Link } from "react-router-dom";

function Cart({
    cart,
    updateQuantity,
    removeFromCart,
    cartTotal
}) {
    return (
        <main className="page-container">

            <h1>My Shopping Cart</h1>

            {cart.length === 0 ? (
                <div className="empty">

                    <h2>Your cart is empty!</h2>

                    <Link
                        to="/products"
                        className="primary-btn"
                    >
                        Start Shopping
                    </Link>

                </div>
            ) : (
                <>
                    {cart.map((item) => {
                        const id = item._id || item.id;

                        return (
                            <div
                                className="cart-item"
                                key={id}
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                />

                                <div className="cart-item-info">

                                    <h3>{item.title}</h3>

                                    <p>
                                        ${Number(item.price).toFixed(2)}
                                    </p>

                                    <div className="quantity">

                                        <button
                                            onClick={() =>
                                                updateQuantity(
                                                    id,
                                                    item.quantity - 1
                                                )
                                            }
                                        >
                                            -
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            onClick={() =>
                                                updateQuantity(
                                                    id,
                                                    item.quantity + 1
                                                )
                                            }
                                        >
                                            +
                                        </button>

                                    </div>

                                    <button
                                        className="remove-btn"
                                        onClick={() =>
                                            removeFromCart(id)
                                        }
                                    >
                                        Remove
                                    </button>

                                </div>
                            </div>
                        );
                    })}

                    <h2>
                        Total: ${cartTotal.toFixed(2)}
                    </h2>

                    <Link
                        to="/checkout"
                        className="buy-btn"
                    >
                        Proceed to Checkout
                    </Link>
                </>
            )}
        </main>
    );
}

export default Cart;