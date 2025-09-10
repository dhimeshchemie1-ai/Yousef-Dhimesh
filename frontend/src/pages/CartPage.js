import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQty } = useCart();

  const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div>
      <h1>Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <div>
          Your cart is empty. <Link to="/">Go Shopping</Link>
        </div>
      ) : (
        <div>
          <ul className="list-group">
            {cartItems.map((item) => (
              <li key={item.id} className="list-group-item">
                <div className="row">
                  <div className="col-md-2">
                    <img src={item.image} alt={item.name} className="img-fluid" />
                  </div>
                  <div className="col-md-4">
                    <Link to={`/product/${item.id}`}>{item.name}</Link>
                  </div>
                  <div className="col-md-2">${item.price}</div>
                  <div className="col-md-2">
                    <input
                      type="number"
                      className="form-control"
                      value={item.qty}
                      onChange={(e) => updateQty(item.id, Number(e.target.value))}
                    />
                  </div>
                  <div className="col-md-2">
                    <button
                      className="btn btn-danger"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="row">
            <div className="col-md-12 text-right">
              <h2>Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)}) items</h2>
              <h3>${total.toFixed(2)}</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
