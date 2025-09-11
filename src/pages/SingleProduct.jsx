import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { addToCart } from "../redux/features/CartSlice";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const SingleProduct = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { products } = useSelector((state) => state.product);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const existingProduct = products.find((p) => p.id === parseInt(id));

    if (existingProduct) {
      setProduct(existingProduct);
      setLoading(false);
    } else {
      const fetchProduct = async () => {
        try {
          const res = await fetch(`https://fakestoreapi.com/products/${id}`);
          const data = await res.json();
          setProduct(data);
        } catch (err) {
          console.error("Failed to fetch product:", err);
          setProduct(null);
        } finally {
          setLoading(false);
        }
      };

      fetchProduct();
    }
  }, [id, products]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-lg font-medium text-gray-700">Loading...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-lg font-medium text-red-600">Product not found</p>
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity: 1 }));


    toast.custom((t) => (
      <div
        className={`bg-white border-l-4 border-green-500 shadow-lg rounded-md p-4 w-80 flex items-start gap-4 ${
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
    <>
      <div className="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded shadow p-4 flex justify-center items-center">
          <img
            src={product.image}
            alt={product.title}
            className="w-64 h-64 object-contain"
          />
        </div>

        <div className="bg-white rounded shadow p-6 space-y-4">
          <h2 className="text-2xl font-bold text-gray-800">{product.title}</h2>
          <p className="text-gray-600">{product.description}</p>
          <p className="text-xl font-semibold text-green-700">
            ${product.price}
          </p>

          <button
            onClick={handleAddToCart}
            className="mt-4 bg-blue-600 text-white py-2 px-6 rounded hover:bg-blue-700 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </>
  );
};

export default SingleProduct;
