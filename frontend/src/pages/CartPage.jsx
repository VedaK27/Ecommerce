import { useEffect, useState } from "react";

import API from "../api/api";

import CartItem from "../components/CartItem";

function CartPage() {
    const [cartItems, setCartItems] = useState([]);

    const fetchCart = async () => {
        const res = await API.get("/cart");

        setCartItems(res.data);
    };

    const placeOrder = async () => {

    const totalAmount = cartItems.reduce(
        (acc, item) =>
            acc +
            item.productId.price * item.quantity,
        0
    );

    await API.post("/orders", {
        customerName: "Veda",
        address: "Pune",
        items: cartItems,
        totalAmount,
    });

    for(let item of cartItems) {

        await API.delete(`/cart/${item._id}`);

    }

    alert("Order Placed");

    fetchCart();
};

    useEffect(() => {
        fetchCart();
    }, []);

    return (
        <div className="page">
            <h1>Cart</h1>

            {cartItems.map((item) => (
                <CartItem
                    key={item._id}
                    item={item}
                    fetchCart={fetchCart}
                />
            ))}

            <button
                className="order-btn"
                onClick={placeOrder}
            >
                Place Order
            </button>
        </div>
    );
}

export default CartPage;