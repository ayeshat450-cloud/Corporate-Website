import React, { useState, useEffect, useRef } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import products from "../data/products"; // adjust path
import logo from "../assets/logof.png";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setProductsMenuOpen(false);
  };

  // Close dropdown on clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProductsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Unique categories
  const categories = [...new Set(products.map((p) => p.category))];
  const formatCategory = (cat) =>
    cat.charAt(0).toUpperCase() + cat.slice(1).replace("-", " ");

  // Handle search submit
  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchQuery.trim().toLowerCase();

    if (!query) return;

    // Check for products
    const productMatch = products.find((p) =>
      p.name.toLowerCase().includes(query)
    );

    if (productMatch) {
      navigate(`/products/${productMatch.category}`);
    } else if (query.includes("contact") || query.includes("call")) {
      navigate("/contact");
    } else if (query.includes("address")) {
      navigate("/contact"); // replace with /address if exists
    } else {
      alert("No matching results found.");
    }
    setSearchQuery("");
  };

  return (
    <header className="sticky top-0 bg-white dark:bg-gray-900 shadow-md z-50 rounded-b-xl px-4 md:px-10">
      <div className="max-w-7xl mx-auto py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" onClick={closeMobileMenu} className="flex items-center">
          <img src={logo} alt="Logo" className="h-12 w-36 object-contain" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-gray-700 dark:text-gray-200 text-base md:text-lg relative">

          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive
                ? "text-blue-600 font-semibold dark:text-blue-400"
                : "hover:text-blue-600 dark:hover:text-blue-400 transition"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive
                ? "text-blue-600 font-semibold dark:text-blue-400"
                : "hover:text-blue-600 dark:hover:text-blue-400 transition"
            }
          >
            About
          </NavLink>

          {/* Products Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setProductsMenuOpen(!productsMenuOpen)}
              className="font-medium hover:text-blue-600 dark:hover:text-blue-400 transition"
            >
              Products
            </button>

            {productsMenuOpen && (
              <div className="absolute bg-white dark:bg-gray-800 shadow-md rounded-md mt-2 py-2 w-48 z-50">
                <Link
                  to="/products"
                  className="block px-4 py-1 hover:bg-gray-100 dark:hover:bg-gray-700"
                  onClick={closeMobileMenu}
                >
                  All Products
                </Link>
                {categories.map((cat) => (
                  <Link
                    key={cat}
                    to={`/products/${cat}`}
                    className="block px-4 py-1 hover:bg-gray-100 dark:hover:bg-gray-700"
                    onClick={closeMobileMenu}
                  >
                    {formatCategory(cat)}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive
                ? "text-blue-600 font-semibold dark:text-blue-400"
                : "hover:text-blue-600 dark:hover:text-blue-400 transition"
            }
          >
            Contact
          </NavLink>

          {/* Small Professional Search Bar */}
          <form
            onSubmit={handleSearch}
            className="flex items-center  border-gray-300 border-0.5 rounded-md overflow-hidden h-7 w-40"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="px-2 w-full py-0 text-sm outline-none text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800"
            />
            <button
              type="submit"
              className="px-2 py-1 bg-white transition"
            >
              🔍
            </button>
          </form>
        </nav>

        {/* Call Section + Mobile Toggle */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-xs text-gray-500 dark:text-gray-300">
              Call us
            </span>
            <a
              href="tel:+923006822036"
              className="text-sm font-medium text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 transition select-text"
            >
              📞 +92 300 6822036
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex items-center justify-center p-2 rounded-md text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <nav className="md:hidden bg-white dark:bg-gray-900 shadow-lg rounded-b-xl px-6 pb-4 flex flex-col gap-3">
          <NavLink to="/" end onClick={closeMobileMenu}>
            Home
          </NavLink>
          <NavLink to="/about" onClick={closeMobileMenu}>
            About
          </NavLink>

          <div>
            <button
              onClick={() => setProductsMenuOpen(!productsMenuOpen)}
              className="font-medium"
            >
              Products
            </button>

            {productsMenuOpen && (
              <div className="pl-4 flex flex-col gap-2">
                <Link to="/products" onClick={closeMobileMenu}>
                  All Products
                </Link>
                {categories.map((cat) => (
                  <Link
                    key={cat}
                    to={`/products/${cat}`}
                    onClick={closeMobileMenu}
                  >
                    {formatCategory(cat)}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/contact" onClick={closeMobileMenu}>
            Contact
          </NavLink>

          {/* Mobile Search */}
          <form
            onSubmit={handleSearch}
            className="flex items-center border rounded-md overflow-hidden mt-2"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="px-2 py-1 w-full text-sm outline-none text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800"
            />
            <button
              type="submit"
              className="px-2 py-1 bg-white transition"
            >
              🔍
            </button> 
          </form>
        </nav>
      )}
    </header>
  );
}
