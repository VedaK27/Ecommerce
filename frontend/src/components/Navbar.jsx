import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <h2>MERN Shop</h2>

            <div>
                <Link to="/">Home</Link>

                <Link to="/cart">Cart</Link>

                <Link to="/admin">Admin</Link>

                <Link to="/order">
                    Orders
                </Link>

            </div>
        </nav>
    );
}

export default Navbar;