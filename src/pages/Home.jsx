import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import ProductList from "../components/ProductList";

import {
  setProducts,
  setLoading,
  setError,
} from "../redux/features/ProductSlice";

const Home = () => {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.product);

  useEffect(() => {
    const fetchProducts = async () => {
      dispatch(setLoading(true));
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        dispatch(setProducts(data));
      } catch (err) {
        dispatch(setError("Failed to fetch products"));
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchProducts();
  }, [dispatch]);

  return (
    <div className="font-sans min-h-screen">
      <section className="bg-gray-300 py-8 px-4 md:px-12">
        <h2 className="text-3xl font-bold text-center mb-10 flex justify-center items-center gap-2 text-red-800">
          All Products
        </h2>

        {loading && (
          <p className="text-center text-gray-500 text-lg">Loading...</p>
        )}
        {error && <p className="text-center text-red-600 text-lg">{error}</p>}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 ">
            {products.slice(0, 20).map((product) => (
              <ProductList key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <footer className="bg-gray-800 text-white text-center py-4">
        © {new Date().getFullYear()} ShopCart. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;
