import React from "react";
import { Link } from "react-router-dom";
import img1 from "../assets/display.png";
import img2 from "../assets/dis.png";
import img3 from "../assets/oo.png";
import img4 from "../assets/bikes1.png";
import img5 from "../assets/washing2.png";
import img6 from "../assets/phone.png";
import img7 from "../assets/home app.png";
import img8 from "../assets/air-coller-dis.png";
import img9 from "../assets/7A.png";

const categories = [
  { name: "Electric Scooties", image: img1, slug: "scooties" },
  { name: "LED TVs", image: img9, slug: "led-tvs" },
  { name: "Air conditioners", image: img3, slug: "ac" },

  { name: "Bikes", image: img4, slug: "bikes" },
  { name: "Washing Machines", image: img5, slug: "washing-machines" },
  { name: "Mobile Phones", image: img6, slug: "mobile-phones" },
  
   { name: "Refrigerators", image: img2, slug: "refrigerators" },
  { name: "Air Coolers", image: img8, slug: "air-coolers" },
  { name: "Home Appliances", image: img7, slug: "home-appliances" }
];

export default function Categories() {
  return (
    <section className="max-w-7xl px-6 py-16 mx-15">
      <h3
        className="text-xl md:text-2xl font-semibold mb-10 text-gray-900 tracking-tight text-center"
        style={{ fontFamily: "SN Pro, sans-serif" }}
      >
        Explore Our Product Categories
      </h3>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
        {categories.map((item) => (
          <Link
            key={item.slug}
            to={`/products/${item.slug}`}
            className="relative group overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition duration-300"
          >
            {/* Image */}
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-64 md:h-72 object-contain transition-transform duration-500 group-hover:scale-110"
            />
            {/* Overlay */}
            <div className="absolute bottom-0 w-full bg-linear-to-t from-[#2695a9] to-transparent bg-opacity-50 p-4 text-center">
              <p
                className="text-white font-semibold text-lg md:text-xl capitalize"
                style={{ fontFamily: "SN Pro, sans-serif" }}
              >
                {item.name}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
