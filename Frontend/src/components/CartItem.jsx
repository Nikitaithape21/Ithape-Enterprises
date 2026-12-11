
import React from "react";
import "../CSS/CartItem.css";

function CartItem({
  item,
  increaseQuantity,
  decreaseQuantity,
  onRemove
}) {
  if (!item) return null;

  const quantity = Number(item.quantity) || 1;
  const price = Number(item.unitPrice) || 0;
  const subtotal = Number(item.subtotal) || price * quantity;

  return (
    <div className="cart-item">

      {/* PRODUCT IMAGE */}
      <div className="cart-item-image">
        <img
          src={item.imageUrl || "/placeholder.png"}
          alt={item.productName || "Product"}
        />
      </div>

      {/* PRODUCT DETAILS */}
      <div className="cart-item-details">
        <h3>{item.productName}</h3>

        {item.sku && (
          <p className="cart-item-category">
            SKU: {item.sku}
          </p>
        )}

        <p className="cart-item-price">
          ₹{price.toLocaleString("en-IN")}
        </p>

        {/* QUANTITY CONTROL */}
        <div className="cart-quantity">

          <button
            type="button"
            className="quantity-btn"
            onClick={() => decreaseQuantity(item.id)}
            disabled={quantity <= 1}
          >
            −
          </button>

          <span className="quantity-value">
            {quantity}
          </span>

          <button
            type="button"
            className="quantity-btn"
            onClick={() => increaseQuantity(item.id)}
            disabled={quantity >= Number(item.stockQuantity)}
          >
            +
          </button>

        </div>
      </div>

      {/* ITEM TOTAL AND REMOVE */}
      <div className="cart-item-actions">
        <span className="cart-item-total">
          ₹{subtotal.toLocaleString("en-IN")}
        </span>

        <button
          type="button"
          className="remove-cart-btn"
          onClick={() => onRemove(item.id)}
        >
          Remove
        </button>
      </div>

    </div>
  );
}

export default CartItem;
