import API from "../api/api";

function ProductCard({ product, fetchCart }) {
    const addToCart = async () => {
        await API.post("/cart", {
            productId: product._id,
            quantity: 1,
        });

        alert("Added to cart") ;

        fetchCart();
    };

    return (
        <div className="card">
            <img src={product.image} alt={product.title} />

            <h3>{product.title}</h3>

            <p>{product.description}</p>

            <h4>₹ {product.price}</h4>

            <button onClick={addToCart}>
                Add To Cart
            </button>
        </div>
    );
}

export default ProductCard;