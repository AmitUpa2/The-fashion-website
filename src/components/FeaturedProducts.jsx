import { useCart } from "../context/CartContext";

const products = [
  { id: 1, name: "Stylish Jacket", price: 2500 },
  { id: 2, name: "Trendy Shoes", price: 1500 },
  { id: 3, name: "Classic Watch", price: 3000 },
];

export default function FeaturedProducts() {
  const { addToCart } = useCart();

  return (
    <section className="py-12 px-6">
      <h2 className="text-3xl font-bold text-center mb-8">Featured Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="p-4 shadow-lg rounded-2xl bg-white text-center">
            <h3 className="text-xl font-semibold">{product.name}</h3>
            <p className="text-gray-600">₹{product.price}</p>

            <button
              onClick={() => addToCart(product)}
              className="mt-3 px-4 py-2 bg-black text-white rounded-xl hover:bg-gray-800"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

