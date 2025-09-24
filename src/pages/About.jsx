import { FiTruck, FiHeart, FiTrendingUp } from "react-icons/fi";

export default function About() {
  return (
    <section className="bg-gray-50">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <img
            src="https://plus.unsplash.com/premium_photo-1664202526559-e21e9c0fb46a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D"
            alt="Fashion"
            className="rounded-2xl shadow-2xl object-cover w-full h-[400px]"
          />
        </div>
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-6 text-gray-800">
            About tHe FaShIoN
          </h1>
          <p className="text-gray-700 leading-relaxed mb-4">
            Welcome to tHe FaShIoN! We are passionate about bringing you the
            latest trends, premium quality fashion, and styles for both boys
            and girls.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Our mission is to help you upgrade your style with ease and confidence.
          </p>
          <button className="mt-4 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition">
            Explore Collection
          </button>
        </div>
      </div>

      {/* Our Story Section */}
<div className="bg-gradient-to-r from-indigo-50 via-white to-pink-50 py-20">
  <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10">
    
    {/* Text Content */}
    <div className="md:w-1/2 text-center md:text-left">
      <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 drop-shadow-sm">
        Our Story
      </h2>
      <p className="text-gray-700 leading-relaxed mb-6 text-lg">
        tHe FaShIoN started with a simple goal: to make trendy, high-quality
        fashion accessible for everyone. Over the years, we have grown into
        a brand that combines <span className="font-semibold text-indigo-600">style</span>, 
        <span className="font-semibold text-pink-600"> comfort</span>, and 
        <span className="font-semibold text-indigo-600"> innovation</span>.
      </p>
      <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-indigo-700 transition transform hover:scale-105">
        Learn More
      </button>
    </div>

    {/* Image / Illustration */}
    <div className="md:w-1/2">
      <img 
        src="https://images.unsplash.com/photo-1564518160120-94178fcdf5d4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fGZhc2hpb24lMjB0aGUlMjBzdG9yeXxlbnwwfHwwfHx8MA%3D%3D" 
        alt="Our Story" 
        className="w-full rounded-xl shadow-xl object-cover"
      />
    </div>
  </div>
</div>

    
      {/* Gallery / Lookbook */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-semibold text-center mb-12 text-gray-800">
          Our Lookbook
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[1,2,3,4,5,6].map((i) => (
            <img
              key={i}
              src={`https://plus.unsplash.com/premium_photo-1664297834135-776f65cc39b2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8bG9vayUyMGJvb2slMjBmYXNoaW9ufGVufDB8fDB8fHww,${i}`}
              alt="Lookbook"
              className="rounded-2xl shadow-lg object-cover w-full h-64 hover:scale-105 transition"
            />
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-900 py-16 text-center text-white">
        <h2 className="text-3xl font-semibold mb-6">Ready to Upgrade Your Style?</h2>
        <p className="mb-6">Explore our collections and find your perfect fashion statement.</p>
        <button className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
          Shop Now
        </button>
      </div>
    </section>
  );
}
