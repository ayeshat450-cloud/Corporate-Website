import React from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data/products"; // adjust path

const ProductsPage = () => {
  const { categoryName } = useParams();

  const filteredProducts = categoryName
    ? products.filter((p) => p.category === categoryName)
    : products;

  // Format category names nicely
  const formatCategory = (cat) =>
    cat.charAt(0).toUpperCase() + cat.slice(1).replace("-", " ");

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">

      {/* Breadcrumbs */}
      <nav className="text-gray-500 mb-6 text-sm sm:text-base" aria-label="breadcrumb">
        <Link to="/" className="hover:text-blue-600 transition">
          Home
        </Link>
        <span className="mx-2">→</span>
        <Link to="/products" className="hover:text-blue-600 transition">
          All Products
        </Link>
        {categoryName && (
          <>
            <span className="mx-2">→</span>
            <span className="text-gray-700">{formatCategory(categoryName)}</span>
          </>
        )}
      </nav>

      {/* Page Title */}
      <h1 className="text-3xl font-bold mb-8 text-center">
        {categoryName ? formatCategory(categoryName) : "All Products"}
      </h1>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="border rounded-lg p-4 shadow-lg hover:shadow-xl transition"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover mb-3 rounded"
              />
              <h3 className="font-semibold text-lg">{product.name}</h3>
              <p className="text-gray-600 mt-1">Price: {product.price}</p>
              <button className="mt-3 w-full bg-blue-600 text-white py-1 rounded hover:bg-blue-700 transition">
                View Product
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 text-lg">No products found in this category.</p>
      )}
    </div>
  );
};

export default ProductsPage;
