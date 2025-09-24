import { FiStar, FiTruck, FiHeart, FiGift } from "react-icons/fi";

export default function Features() {
  return (
    <section className="bg-gray-50 min-h-screen">
      {/* Page Header */}
      <div className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-4">
          Fashion Features
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Explore why tHe FaShIoN is your ultimate style destination – from exclusive collections and fast delivery to personalized fashion experiences.
        </p>
      </div>

      {/* Collections Gallery */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">
          Featured Collections
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[1,2,3,4,5,6].map((i) => (
            <div
              key={i}
              className="rounded-3xl overflow-hidden shadow-lg transform hover:scale-105 transition duration-500"
            >
              <img
                src={`https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D,${i}`}
                alt={`Collection ${i}`}
                className="w-full h-64 object-cover"
              />
              <div className="p-4 bg-white">
                <h3 className="font-semibold text-lg mb-2">Collection {i}</h3>
                <p className="text-gray-600 text-sm">
                  Trendy fashion picks curated for every style enthusiast.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call To Action */}
      <div className="bg-gray-900  py-16 text-center text-white">
        <h2 className="text-3xl font-semibold mb-4">Experience tHe FaShIoN</h2>
        <p className="mb-6 max-w-xl mx-auto">
          Dive into our exclusive collections, enjoy fast delivery, and personalize your fashion journey.
        </p>
        <button className="bg-white text-indigo-600 px-10 py-4 rounded-full font-semibold hover:bg-gray-100 transition transform hover:scale-105">
          Shop Now
        </button>
      </div>
    </section>
  );
}

// Reusable Feature Card Component
function FeatureCard({ icon, title, desc }) {
  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 text-center transform hover:scale-105 transition duration-500">
      {icon}
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </div>
  );
}
