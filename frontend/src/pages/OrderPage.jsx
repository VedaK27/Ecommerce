import { useEffect, useState } from "react";

import API from "../api/api";

function OrdersPage() {

    const [orders, setOrders] = useState([]);

    const fetchOrders = async () => {

        const res = await API.get("/orders");

        setOrders(res.data);
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    return (
        <div className="page">

            <h1>Orders</h1>

            {
                orders.length === 0 ? (

                    <p>No Orders Yet</p>

                ) : (

                    orders.map((order) => (

                        <div
                            className="card"
                            key={order._id}
                        >

                            <h3>
                                {order.customerName}
                            </h3>

                            <p>
                                Address:
                                {order.address}
                            </p>

                            <p>
                                Total:
                                ₹ {order.totalAmount}
                            </p>

                            <h4>Items:</h4>

                            {
                                order.items.map((item) => (

                                    <p key={item._id}>
                                        {
                                            item.productId.title
                                        }
                                    </p>

                                ))
                            }

                        </div>
                    ))
                )
            }

        </div>
    );
}

export default OrdersPage;