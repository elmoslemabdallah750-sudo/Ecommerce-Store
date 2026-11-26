import  { useContext } from "react";
import { Link } from "react-router-dom";
import { Contexted } from "../context/context";
import { TiShoppingCart } from "react-icons/ti";
import { RiDeleteBin6Line } from "react-icons/ri";
import "./cart.css";

const Cart = () => {
  const { addCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart } =
    useContext(Contexted);

  // حساب المجموع الكلي
  const subtotal = addCart.reduce(
    (acc, item) => acc + (item.price || 0) * (item.quantity || 1),
    0
  );

  const totalItems = addCart.reduce(
    (acc, item) => acc + (item.quantity || 1),
    0
  );

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h2>
          Shopping Cart <span>({totalItems} {totalItems === 1 ? "Item" : "Items"})</span>
        </h2>
      </div>

      {addCart.length === 0 ? (
        <div className="cart-empty">
          <TiShoppingCart className="cart-empty-icon" />
          <h3>Your cart is empty</h3>
          <p>Looks like you haven't added any products to your cart yet.</p>
          <Link to="/" className="btn-shopping">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-content">
          {/* قائمة المنتجات */}
          <div className="cart-items">
            {addCart.map((item) => {
              const qty = item.quantity || 1;
              const itemTotal = (item.price * qty).toFixed(2);

              return (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-img">
                    <img src={item.thumbnail} alt={item.title} />
                  </div>

                  <div className="cart-item-info">
                    <Link to={`/products/${item.id}`}>{item.title}</Link>
                    <span className="cart-item-category">{item.category}</span>
                    <span className="cart-item-unit-price">${item.price}</span>
                  </div>

                  {/* أزرار زيادة ونقصان الكمية */}
                  <div className="cart-item-quantity">
                    <button
                      className="qty-btn"
                      onClick={() => decreaseQuantity(item.id)}
                      title="Decrease"
                    >
                      -
                    </button>
                    <span className="qty-number">{qty}</span>
                    <button
                      className="qty-btn"
                      onClick={() => increaseQuantity(item.id)}
                      title="Increase"
                    >
                      +
                    </button>
                  </div>

                  {/* سعر الإجمالي للمنتج */}
                  <div className="cart-item-total">
                    ${itemTotal}
                  </div>

                  {/* زر الحذف */}
                  <button
                    className="cart-item-delete"
                    onClick={() => removeFromCart(item.id)}
                    title="Remove item"
                  >
                    <RiDeleteBin6Line />
                  </button>
                </div>
              );
            })}
          </div>

          {/* ملخص الطلب */}
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Items Total:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span style={{ color: "#0be00b", fontWeight: 600 }}>Free</span>
            </div>
            <div className="summary-row total">
              <span>Grand Total:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <button className="btn-checkout">
              Proceed to Checkout
            </button>

            <button className="btn-clear" onClick={clearCart}>
              Clear Cart
            </button>

            <Link
              to="/"
              style={{
                textAlign: "center",
                color: "#7d7d7d",
                fontSize: "14px",
                textDecoration: "underline",
                marginTop: "6px",
              }}
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
