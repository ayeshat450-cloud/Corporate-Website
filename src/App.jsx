import { Route, Routes } from "react-router-dom";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Categories from "./components/Categories.jsx";
import FeaturedProducts from "./components/FeaturedProducts.jsx";
import TrustSection from "./components/TrustSection.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import ProductsPage from "./components/ProductsPage.jsx";


export default function App() {
  return (
   <>
      <Header />

      <Routes>
  <Route
    path="/"
    element={
      <>
        <Hero />
        <Categories />
        <FeaturedProducts />
        <TrustSection />
        <Footer />
      </>
    }
  />
  <Route path="/about" element={<><About /> <Footer /></>} />
  <Route path="/contact" element={<Contact />} />

  {/* All products */}
  <Route
    path="/products"
    element={
      <>
        <ProductsPage />
        <Footer />
      </>
    }
  />

  {/* Category-based products */}
  <Route
    path="/products/:categoryName"
    element={
      <>
        <ProductsPage />
        {/* <Footer /> */}
      </>
    }
  />
</Routes>

  
 </>
  );
}
