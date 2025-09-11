import React from "react";

const CartItem = ({ item, onIncrease, onDecrease, onRemove }) => {
  return (
    <div className="flex items-center justify-between border p-4 rounded-lg shadow-sm bg-white">
      <img
        src={item.image}
        alt={item.title}
        className="w-16 h-16 object-contain"
      />

      <div className="flex-1 ml-4">
        <h2 className="font-semibold text-gray-800">{item.title}</h2>
        <p className="text-sm text-gray-600">Price: ${item.price}</p>
        <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
        <p className="text-sm font-semibold text-black">
          Total: ${(item.price * item.quantity).toFixed(2)}
        </p>
      </div>

      <div className="space-x-2 flex-shrink-0">
        <button
          onClick={() => onIncrease(item.id)}
          className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white rounded"
        >
          +
        </button>

        <button
          onClick={() => onDecrease(item.id)}
          className="px-3 py-1 bg-yellow-500 hover:bg-yellow-600 text-white rounded"
        >
          -
        </button>

        <button
          onClick={() => onRemove(item.id)}
          className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded"
        >
          X
        </button>
      </div>
    </div>
  );
};

export default CartItem;
