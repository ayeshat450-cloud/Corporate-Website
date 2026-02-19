import { useEffect, useState } from "react";
import { FaShieldAlt, FaCreditCard, FaHeadset } from "react-icons/fa";
import cert1 from "../assets/f11.png";
import cert2 from "../assets/f11.png";
import cert3 from "../assets/oo.png";
import cert4 from "../assets/oo.png";

export default function TrustSection() {
  const [customers, setCustomers] = useState(0);
  const [products, setProducts] = useState(0);
  const [years, setYears] = useState(0);

  useEffect(() => {
    const targetCustomers = 50000;
    const targetProducts = 20000;
    const targetYears = 40;

    let count = 0;
    const interval = setInterval(() => {
      count += 500;
      if (count >= targetCustomers) {
        count = targetCustomers;
        clearInterval(interval);
      }
      setCustomers(count);
      setProducts(Math.floor((count / targetCustomers) * targetProducts));
      setYears(Math.floor((count / targetCustomers) * targetYears));
    }, 20);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="max-w-7xl mx-15 px-6 bg-white py-16">
      {/* Section Header */}
      <div className="text-center mb-10">
        <h3 className="text-3xl font-bold text-gray-800 mb-2">
          Why Choose CH Tariq Corporation
        </h3>
        <p className="text-gray-600 text-base max-w-2xl mx-auto">
          Trusted by thousands with reliable products, flexible plans, and dedicated support.
        </p>
      </div>

      {/* Trust Feature Cards */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        {[
          {
            icon: <FaShieldAlt className="text-4xl text-blue-600 mx-auto mb-4" />,
            title: "Expertise & Reliability",
            description: "Over 40 years delivering trusted products and support",
          },
          {
            icon: <FaCreditCard className="text-4xl text-green-600 mx-auto mb-4" />,
            title: "Flexible EMI Plans",
            description: "Affordable monthly installment options for all budgets",
          },
          {
            icon: <FaHeadset className="text-4xl text-purple-600 mx-auto mb-4" />,
            title: "Dedicated Support",
            description: "Prompt, reliable after‑sales service",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="bg-gray-50 p-6 rounded-2xl shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
          >
            {item.icon}
            <h4 className="text-xl font-semibold text-gray-800 mb-2 text-center">
              {item.title}
            </h4>
            <p className="text-gray-600 text-sm text-center">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      {/* Metrics / Counters */}
      <div className="flex justify-center mb-16 ">
  <div className="grid md:grid-cols-3 gap-45 text-center">
    {[
      { number: customers, label: "Happy Customers" },
      { number: products, label: "Products Sold" },
      { number: years, label: "Years of Service" },
    ].map((metric) => (
      <div
        key={metric.label}
        className="bg-linear-to-tr from-blue-50 to-blue-100 p-6 rounded-2xl shadow-md hover:shadow-lg transition duration-300"
      >
        <h4 className="text-4xl font-bold text-blue-600 mb-1">
          {metric.number.toLocaleString()}+
        </h4>
        <p className="text-gray-700 text-base text-[15px] font-medium">
          {metric.label}
        </p>
      </div>
    ))}
  </div>
</div>


      {/* Divider */}
      <div className="border-t border-gray-200 my-8"></div>

      {/* Certificates / Awards */}
      <div className="text-center mb-8">
        <h4 className="text-2xl font-semibold text-gray-800 mb-6">
          Certifications & Awards
        </h4>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 items-center justify-items-center">
          {[cert1, cert2, cert3, cert4].map((cert, idx) => (
            <div
              key={idx}
              className="relative group hover:scale-105 transform transition duration-300"
            >
              <img
                src={cert}
                alt={`Certificate ${idx + 1}`}
                className="h-28 md:h-36 object-contain"
              />
              <div className="absolute inset-0 bg-gray-800 bg-opacity-0 group-hover:bg-opacity-25 transition"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
