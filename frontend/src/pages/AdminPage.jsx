import { useEffect, useState } from "react";

import API from "../api/api";

import ProductForm from "../components/ProductForm";

function AdminPage() {
    const [products, setProducts] = useState([]);

    const fetchProducts = async () => {
        const res = await API.get("/products");

        setProducts(res.data);
    };

    const deleteProduct = async (id) => {
        await API.delete(`/products/${id}`);

        fetchProducts();
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div className="page">
            <h1>Admin Dashboard</h1>

            <ProductForm
                fetchProducts={fetchProducts}
            />

            <div className="products-grid">
                {products.map((product) => (
                    <div className="card" key={product._id}>
                        <img
                            src={product.image}
                            alt={product.title}
                        />

                        <h3>{product.title}</h3>

                        <p>{product.description}</p>

                        <h4>₹ {product.price}</h4>

                        <button
                            onClick={() =>
                                deleteProduct(product._id)
                            }
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default AdminPage;