import React from "react";
import { useCart } from "./CartContext.jsx";
import "../Style/Cart.css";

const Cart = () => {
  const { cart, removeFromCart, updateQty } = useCart();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);


  return (
    <div className="cart_page">
      <h2>Shopping Cart</h2>
      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} className="cart_item">
            <img src={item.image} alt={item.title} className="cart_img" />
            <div className="cart_details">
              <p className="title">{item.name}</p>
              <div className="totals">
                <p>Price: &#8377;{item.price} /-</p>
                <p className="total">Total : &#8377; {item.price * item.qty} /-</p>
              </div>
              
              <div className="qty_control">
                <button onClick={() => updateQty(item.id, item.qty - 1)}>
                  -
                </button>
                <span>{item.qty}</span>
                <button onClick={() => updateQty(item.id, item.qty + 1)}>
                  +
                </button>
              </div>
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          </div>
        ))
      )}

      <div className="subtotal_box">
        <h3>
          Subtotal ({totalItems} items): <span>{subtotal} Rs</span>
        </h3>
        <button className="checkout_btn">Proceed to Checkout</button>
      </div>
    </div>
  );
};

export default Cart;
