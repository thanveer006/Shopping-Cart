import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/features/CartSlice";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const ProductList = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity: 1 }));

    toast.custom((t) => (
      <div
        className={`bg-white border-l-4 border-green-500 shadow-lg rounded-md p-4 w-80 flex items-start gap-4 transition-all duration-300 ${
          t.visible ? "animate-enter" : "animate-leave"
        }`}
      >
        <div className="text-green-600 text-xl"></div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-800 mb-1">
            Added to Cart
          </p>
          <p className="text-xs text-gray-600 truncate">{product.title}</p>
          <Link
            to="/cart"
            className="mt-2 inline-block text-sm text-blue-600 hover:underline"
          >
            View Cart
          </Link>
        </div>
      </div>
    ));
  };

  return (
    <div className="bg-white flex flex-col justify-between rounded-xl shadow hover:shadow-xl transition duration-300 p-5">
      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
          className="h-40 object-contain mb-4 mx-auto"
        />
      </Link>

      <Link to={`/product/${product.id}`}>
        <h3 className="text-sm font-semibold text-center text-gray-800 h-12 overflow-hidden line-clamp-2 mb-2">
          {product.title}
        </h3>
      </Link>

      <div className="text-center mb-4">
        <p className="text-lg font-bold text-black">
          ${product?.price?.toFixed?.(2) || "N/A"}
        </p>
        <p className="text-sm text-gray-400 line-through">
          ${(product?.price ? (product.price * 1.8).toFixed(2) : "N/A")}
        </p>
      </div>

      <button
        onClick={handleAddToCart}
        className="mt-auto bg-blue-600 text-white font-medium py-2 px-4 rounded-lg hover:bg-blue-700 transition"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductList;
