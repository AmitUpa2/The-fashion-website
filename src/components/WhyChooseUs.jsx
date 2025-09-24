import React from "react";
import { FaStar, FaShippingFast, FaHeadset, FaUndoAlt } from "react-icons/fa";

const WhyChooseUs = () => {
  const features = [
    {
      title: "Premium Quality",
      desc: "We provide top-notch products made with high-quality materials for a premium experience.",
      icon: <FaStar className="text-yellow-400 " />,
    },
    {
      title: "Fast Delivery",
      desc: "Get your orders delivered lightning-fast with our reliable and efficient delivery system.",
      icon: <FaShippingFast className="text-red-500" />,
    },
    {
      title: "24/7 Support",
      desc: "Our dedicated support team is available round-the-clock to solve your queries instantly.",
      icon: <FaHeadset className="text-green-400" />,
    },
    {
      title: "Easy Returns",
      desc: "Enjoy hassle-free returns and exchanges with our smooth and customer-friendly process.",
      icon: <FaUndoAlt className="text-pink-400" />,
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 text-center">
        {/* Section Heading */}
        <h2 className="text-4xl font-extrabold text-gray-900 mb-6">
          Why Choose <span className="text-red-600">Us</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-14">
          We aim to provide you with the best shopping experience — high quality products,
          fast service, and unmatched customer care.
        </p>

        {/* Features Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white group p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transform transition-all duration-300 border border-gray-100"
            >
              {/* Icon */}
              <div className="flex justify-center items-center w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 group-hover:from-gray-200 group-hover:to-gray-300 transition-all">
                <span className="text-3xl">{feature.icon}</span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-800 group-hover:text-red-600 transition-colors">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 mt-3 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
