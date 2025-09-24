import { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const slides = [
  {
    img: "./images/photo-1.jpeg",
    title: "Discover Your Style",
    subtitle1: "New Season",
    subtitle2: "Collection",
  },
  {
    img: "./images/photo-3.jpeg",
    title: "Trendy Boys Wear",
    subtitle1: "Street Style",
    subtitle2: "Essentials",
  },
  {
    img: "./images/photo-5.jpeg",
    title: "Girls Fashion",
    subtitle1: "Modern Looks",
    subtitle2: "Everyday Glam",
  },
  {
    img: "./images/photo-4.jpeg",
    title: "Fresh Arrivals",
    subtitle1: "Casual &",
    subtitle2: "Party Wear",
  },
  {
    img: "./images/photo-2.jpeg",
    title: "Big Fashion Sale",
    subtitle1: "Up to 50%",
    subtitle2: "OFF",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const sliderRef = useRef(null);

  const extendedSlides = [slides[slides.length - 1], ...slides, slides[0]];

  
  useEffect(() => {
    const autoSlide = setInterval(() => {
      nextSlide();
    }, 5000); // every 5s
    return () => clearInterval(autoSlide);
  }, []);

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setIndex((prev) => prev + 1);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setIndex((prev) => prev - 1);
  };

  const handleTransitionEnd = () => {
    setIsAnimating(false);
    if (index === extendedSlides.length - 1) {
      setIndex(1);
      sliderRef.current.style.transition = "none";
      sliderRef.current.style.transform = `translateX(-100%)`;
    } else if (index === 0) {
      setIndex(slides.length);
      sliderRef.current.style.transition = "none";
      sliderRef.current.style.transform = `translateX(-${slides.length * 100}%)`;
    }
  };

  useEffect(() => {
    if (sliderRef.current) {
      requestAnimationFrame(() => {
        sliderRef.current.style.transition = "transform 0.9s ease-in-out";
        sliderRef.current.style.transform = `translateX(-${index * 100}%)`;
      });
    }
  }, [index]);

  return (
    <div className="relative w-full h-[75vh] overflow-hidden">
      {/* Slider Container */}
      <div
        ref={sliderRef}
        className="flex h-full"
        onTransitionEnd={handleTransitionEnd}
      >
        {extendedSlides.map((slide, i) => (
          <div key={i} className="flex-shrink-0 w-full h-full relative">
            {/* Background Image */}
            <img
              src={slide.img}
              alt={`Slide ${i}`}
              className="w-full h-full object-cover transition-opacity duration-700"
            />
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/50"></div>
            {/* Text Content */}
            <div className="absolute top-1/2 left-[10%] -translate-y-1/2 text-white max-w-[550px] animate-fadeIn">
              <h2 className="text-3xl md:text-5xl font-bold drop-shadow-lg">
                {slide.title}
              </h2>
              <span className="block text-4xl md:text-6xl font-extrabold drop-shadow-md">
                {slide.subtitle1}
              </span>
              <span className="block text-4xl md:text-6xl font-extrabold drop-shadow-md">
                {slide.subtitle2}
              </span>
              <button className="mt-6 bg-red-600 hover:bg-red-700 px-8 py-3 text-lg rounded-lg shadow-xl transition transform hover:scale-105">
                Shop Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/30 backdrop-blur-sm hover:bg-white/60 p-3 rounded-full text-white transition"
      >
        <FiChevronLeft size={30} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/30 backdrop-blur-sm hover:bg-white/60 p-3 rounded-full text-white transition"
      >
        <FiChevronRight size={30} />
      </button>

      {/* Dots Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`h-3 w-3 rounded-full transition-all duration-300 ${
              index === i + 1
                ? "bg-white scale-125 shadow-lg"
                : "bg-white/50 hover:bg-white/80"
            }`}
            onClick={() => setIndex(i + 1)}
          />
        ))}
      </div>
    </div>
  );
}
