import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./Pages/home";
import Books from "./Pages/Books"
import Contact from "./Pages/contact";
import { CartProvider } from "./context/CartContext";
import Cart from "./Pages/Cart";

function App() {
  return (
    <CartProvider>
      <Router>
        <Navbar />
        <div style={{ minHeight: "80vh" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Books" element={<Books />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </div>
        
      </Router>
    </CartProvider>
  );
}

export default App;
