import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity } from '../redux/cartSlice';
import { Button } from 'react-bootstrap';

function Cart() {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const handleRemoveItem = (menuItemID) => {
    dispatch(removeFromCart(menuItemID));
  };

  const handleQuantityChange = (menuItemID, newQuantity) => {
    if (newQuantity < 1) return;
    dispatch(updateQuantity({ menuItemID, quantity: newQuantity }));
  };

  return (
    <div className="cart-drawer p-3" style={{ color: '#000' }}>
      <h3 style={{ color: '#000' }}>Panier</h3>
      {cart.items.length === 0 ? (
        <p style={{ color: '#000' }}>Votre panier est vide</p>
      ) : (
        <>
          {cart.items.map((item) => (
            <div key={item.menuItemID} className="cart-item mb-3 border-bottom pb-2">
              <div className="d-flex justify-content-between align-items-center">
                <h6 style={{ color: '#000', margin: 0 }}>{item.itemName}</h6>
                <Button 
                  variant="outline-danger" 
                  size="sm"
                  onClick={() => handleRemoveItem(item.menuItemID)}
                >
                  ×
                </Button>
              </div>
              <div className="d-flex justify-content-between align-items-center mt-2">
                <div className="quantity-controls">
                  <Button 
                    variant="outline-secondary" 
                    size="sm"
                    onClick={() => handleQuantityChange(item.menuItemID, item.quantity - 1)}
                  >
                    -
                  </Button>
                  <span className="mx-2" style={{ color: '#000' }}>{item.quantity}</span>
                  <Button 
                    variant="outline-secondary" 
                    size="sm"
                    onClick={() => handleQuantityChange(item.menuItemID, item.quantity + 1)}
                  >
                    +
                  </Button>
                </div>
                <div className="price" style={{ color: '#000' }}>
                  {(item.price * item.quantity).toFixed(2)}€
                </div>
              </div>
            </div>
          ))}
          <div className="total mt-3">
            <h5 style={{ color: '#000' }}>Total: {cart.total.toFixed(2)}€</h5>
            <Button variant="success" className="w-100">
              Commander
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
