import React from "react"
import img1 from "../assets/fp1.png"
import img2 from "../assets/fp2.png"
import img3 from "../assets/fp3.png"

const products = [
  { name: "Electric Scooty", image: img1, price: 145000, tag: "New" },
  { name: "Refrigerator", image: img2, price: 60000, tag: "Hot" },
  { name: "Air Conditioner", image: img3, price: 75000, tag: "Sale" },
]

export default function FeaturedProducts() {
  return (
    <section
      className="pt-10 pb-20 mx-15 bg-gradient-dynamic bg-size-200 animate-gradient-move"
    >
      <div className="max-w-7xl mx-auto px-6">
        <h3
          className="text-4xl font-bold text-center text-gray-900 mb-14"
          style={{ fontFamily: "SN Pro, sans-serif" }}
        >
          Featured Products
        </h3>

        <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-10">
          {products.map((product) => (
            <div
              key={product.name}
              className="relative bg-white border border-gray-300 rounded-3xl shadow-xl p-6 animate-float transition-transform duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              {product.tag && (
                <span className="absolute top-4 left-4 text-xs font-bold text-white px-3 py-1 rounded-full bg-linear-to-r from-red-500 to-red-700">
                  {product.tag}
                </span>
              )}

              <div className="flex justify-center items-center mb-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-44 w-auto object-contain transition-transform duration-700 hover:scale-110"
                />
              </div>

              <h4
                className="text-xl font-semibold text-gray-800 mb-2"
                style={{ fontFamily: "SN Pro, sans-serif" }}
              >
                {product.name}
              </h4>

              <p
                className="text-sm text-gray-500 mb-3"
                style={{ fontFamily: "SN Pro, sans-serif" }}
              >
                Premium choice
              </p>

              <p
                className="text-blue-700 font-bold text-xl mb-5"
                style={{ fontFamily: "SN Pro, sans-serif" }}
              >
                PKR {product.price.toLocaleString()}
              </p>

              <button className="text-sm font-medium px-6 py-2 rounded-full text-white bg-linear-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 transition">
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
