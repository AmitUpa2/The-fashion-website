import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

export default function BoysGirlsSection() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("boys");
  const { addToCart } = useCart();

  useEffect(() => {
    fetch("/src/data/products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const filteredProducts = products.filter(
    (p) => p.category === selectedCategory
  );

  return (
    <section className="px-4 py-14 max-w-7xl mx-auto">
    <h2
  className="text-4xl md:text-5xl font-extrabold text-center mb-10 
  bg-gradient-to-r from-slate-800 via-indigo-600 to-slate-500 
  bg-clip-text text-transparent tracking-wide"
>
  Explore Our Latest Fashion
</h2>


      <div className="flex justify-center gap-6 mb-10">
        <button
          className={`px-8 py-3 rounded-full text-lg font-bold shadow-md transition-all duration-300 
            ${
              selectedCategory === "boys"
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg scale-105"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          onClick={() => setSelectedCategory("boys")}
        >
          Boys Collection
        </button>

        <button
          className={`px-8 py-3 rounded-full text-lg font-bold shadow-md transition-all duration-300 
            ${
              selectedCategory === "girls"
                ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg scale-105"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          onClick={() => setSelectedCategory("girls")}
        >
          Girls Collection
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white shadow-xl rounded-2xl overflow-hidden 
              hover:shadow-2xl hover:scale-105 transform transition-all duration-300"
          >
            {/* Product Image */}
            <div className="relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-60 object-cover"
              />
              {/* Overlay Hover Effect */}
              <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition"></div>
            </div>

            {/* Product Details */}
            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
                {product.name}
              </h3>
              <p className="text-2xl font-bold text-indigo-600 mt-1">
                ₹{product.price}
              </p>

              <button
                onClick={() => addToCart(product)}
                className="mt-4 w-full bg-gradient-to-r from-indigo-500 to-purple-600 
                text-white py-2 rounded-xl font-semibold shadow-md 
                hover:scale-105 hover:shadow-xl transition-all duration-300"
              >
               Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
