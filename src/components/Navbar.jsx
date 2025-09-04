import React from "react";
import "../Style/Style.css";
import { useCart } from "./CartContext.jsx";

const Navbar = () => {
  const { cart, toggleCart } = useCart();

  return (
    <nav>
      <div className="nav_box">
        <span className="my_shop">Cartify</span>

        <div className="cart" onClick={toggleCart}>
          <span>
            <i className="fas fa-cart-plus"></i>
          </span>
          <span className="badge">{cart.length}</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
