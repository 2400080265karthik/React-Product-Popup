import React, { useState } from 'react';
import './ProductPopup.css';

const ProductPopup = ({ product, onClose }) => {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>
          &times;
        </button>
        
        <div className="popup-body">
          <div className="product-image">
            <img src={product.image} alt={product.name} />
          </div>
          
          <div className="product-details">
            <h2>{product.name}</h2>
            <p className="product-price">${product.price}</p>
            <p className="product-description">{product.description}</p>
            
            <div className="product-specs">
              <h3>Specifications:</h3>
              <ul>
                {product.specs && product.specs.map((spec, index) => (
                  <li key={index}>{spec}</li>
                ))}
              </ul>
            </div>
            
            <div className="quantity-selector">
              <label>Quantity:</label>
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                -
              </button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
            
            <div className="action-buttons">
              <button className="add-to-cart-btn">
                Add to Cart
              </button>
              <button className="buy-now-btn">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPopup;
