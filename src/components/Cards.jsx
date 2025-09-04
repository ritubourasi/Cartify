import React from 'react';
import '../Style/Cards.css';
import {useCart} from './CartContext.jsx';

const Cards = ({ item }) => {
  const { title, author, price, image } = item;
  const { addToCart } = useCart();

  return (
    <div className="cards">
      <div className="image_box">
        <img src={image} alt="Image" />
      </div>

      <div className="details">
        <p>{title}</p>
        <p>{author}</p>
        <p>Price - {price} Rs</p>
        <button onClick={() => addToCart(item)}>Add to Cart</button>
      </div>
    </div>
  );
};

export default Cards;
