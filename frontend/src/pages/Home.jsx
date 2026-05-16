import { useEffect, useState } from "react";

import API from "../api/api";

import ProductCard from "../components/ProductCard";

function Home() {
    const [products, setProducts] = useState([]);

    const fetchProducts = async () => {
        const res = await API.get("/products");

        setProducts(res.data);
    };

    const fetchCart = async () => {
        await API.get("/cart");
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div className="page">
            <h1>Products</h1>

            <div className="products-grid">
                {products.map((product) => (
                    <ProductCard
                        key={product._id}
                        product={product}
                        fetchCart={fetchCart}
                        fetchProducts={fetchProducts}
                    />
                ))}
            </div>
        </div>
    );
}

export default Home;