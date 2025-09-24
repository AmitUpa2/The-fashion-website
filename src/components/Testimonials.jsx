import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    fetch("/src/data/testimonials.json")
      .then((res) => res.json())
      .then((data) => setTestimonials(data));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [index, testimonials]);

  const prevSlide = () => {
    setDirection(-1);
    setIndex(index === 0 ? testimonials.length - 1 : index - 1);
  };

  const nextSlide = () => {
    setDirection(1);
    setIndex(index === testimonials.length - 1 ? 0 : index + 1);
  };

  if (!testimonials.length) return null;

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-800">
        What Our Customers Say
      </h2>

      <div className="relative max-w-6xl mx-auto px-6">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={testimonials[index].id}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 150 : -150 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -150 : 150 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="bg-white shadow-2xl rounded-3xl p-12 text-center border border-gray-100"
          >
            <img
              src={testimonials[index].image}
              alt={testimonials[index].name}
              className="w-28 h-28 rounded-full mx-auto mb-8 border-4 border-indigo-500 object-cover shadow-lg"
            />
            <p className="text-xl text-gray-700 italic leading-relaxed mb-6 max-w-3xl mx-auto">
              "{testimonials[index].text}"
            </p>
            <h4 className="text-2xl font-semibold text-gray-900">
              {testimonials[index].name}
            </h4>
            <span className="text-gray-500 text-sm">
              {testimonials[index].role}
            </span>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-0 md:left-[-70px] top-1/2 transform -translate-y-1/2 bg-white p-4 rounded-full shadow-md hover:scale-110 transition"
        >
          <FiChevronLeft size={24} />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-0 md:right-[-70px] top-1/2 transform -translate-y-1/2 bg-white p-4 rounded-full shadow-md hover:scale-110 transition"
        >
          <FiChevronRight size={24} />
        </button>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-3 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > index ? 1 : -1);
                setIndex(i);
              }}
              className={`h-3 w-3 rounded-full transition-all ${
                i === index ? "bg-indigo-600 w-6" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
