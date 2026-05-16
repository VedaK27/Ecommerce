import API from "../api/api";

function CartItem({ item, fetchCart }) {
    const removeItem = async () => {
        await API.delete(`/cart/${item._id}`);

        fetchCart();
    };

    return (
        <div className="cart-item">
            <img
                src={item.productId.image}
                alt={item.productId.title}
            />

            <div>
                <h3>{item.productId.title}</h3>

                <p>₹ {item.productId.price}</p>

                <p>Quantity: {item.quantity}</p>
            </div>

            <button onClick={removeItem}>
                Remove
            </button>
        </div>
    );
}

export default CartItem;