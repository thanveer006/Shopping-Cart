import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  increaseQty,
  decreaseQty,
  removeFromCart,
  resetCart,
} from "../redux/features/cartSlice";
import CartItem from "./cartItem";

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItems);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
        Your Shopping Cart
      </h1>

      {cartItems.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">Your cart is empty.</p>
      ) : (
        <div className="max-w-3xl mx-auto space-y-4">
          {cartItems.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onIncrease={() => dispatch(increaseQty(item.id))}
              onDecrease={() => dispatch(decreaseQty(item.id))}
              onRemove={() => dispatch(removeFromCart(item.id))}
            />
          ))}

          <div className="text-right mt-6">
            <h2 className="text-xl font-semibold">
              Total: ${total.toFixed(2)}
            </h2>
            <button
              onClick={() => dispatch(resetCart())}
              className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Reset Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
