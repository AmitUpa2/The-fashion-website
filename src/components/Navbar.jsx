import { useState } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartItems } = useCart();
  const cartCount = cartItems.length;
  const toggleMenu = () => setMobileMenuOpen(!isMobileMenuOpen);

  // Menu items aur unke routes
  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Features", path: "/features" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="bg-gray-900 text-white shadow-md px-6 py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo + Tagline */}
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold tracking-wider">tHe FaShIoN</h1>
          <span className="text-xs text-gray-300 mt-1">Upgrade Your Style</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 items-center">
          {menuItems.map((item) => (
            <li key={item.name} className="relative group cursor-pointer transition-all">
              <Link to={item.path} className="hover:text-gray-300">
                {item.name}
              </Link>
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-indigo-500 transition-all duration-300 group-hover:w-full"></span>
            </li>
          ))}

          {/* Search Bar */}
          <input
            type="text"
            placeholder="Search..."
            className="px-3 py-1 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {/* Cart Icon */}
          <div className="relative">
            <ShoppingCart className="ml-4 cursor-pointer hover:text-gray-300 transition" />
            {cartCount > 0 && (
              <span className="absolute -top-2 right-0 bg-red-500 text-xs px-1.5 rounded-full">
                {cartCount}
              </span>
            )}
          </div>
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <div className="relative">
            <ShoppingCart className="cursor-pointer hover:text-gray-300 transition" />
            {cartCount > 0 && (
              <span className="absolute -top-2 right-0 bg-red-500 text-xs px-1.5 rounded-full">
                {cartCount}
              </span>
            )}
          </div>

          <button onClick={toggleMenu}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <ul className="md:hidden mt-4 flex flex-col gap-4 px-4 animate-slideDown">
          {menuItems.map((item) => (
            <li
              key={item.name}
              className="hover:text-gray-300 cursor-pointer border-b border-gray-700 py-2"
            >
              <Link to={item.path}>{item.name}</Link>
            </li>
          ))}
          <input
            type="text"
            placeholder="Search..."
            className="px-3 py-1 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 mt-2"
          />
        </ul>
      )}
    </nav>
  );
}
