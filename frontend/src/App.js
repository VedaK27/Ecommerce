import {
    BrowserRouter,
    Routes,
    Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import CartPage from "./pages/CartPage";
import AdminPage from "./pages/AdminPage";

import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />

                <Route
                    path="/cart"
                    element={<CartPage />}
                />

                <Route
                    path="/admin"
                    element={<AdminPage />}
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;