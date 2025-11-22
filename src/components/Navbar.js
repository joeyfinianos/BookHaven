import { Link } from "react-router-dom";
import "../assets/Navbar.css";
import { useContext } from "react";
import { CartContext } from "../context/CartContext.js";
export default function Navbar() {
  const { cartItems } = useContext(CartContext);
  return (
    <nav className="navbar">
      <h1 className="logo">BookHaven</h1>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/Books">Books</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/cart" className="cart-link">
          🛒 Cart ({cartItems.length})
        </Link>
      </div>
    </nav>
  );
}
