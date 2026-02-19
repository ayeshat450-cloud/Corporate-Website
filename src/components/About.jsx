"use client";
import Autoplay from "embla-carousel-autoplay";
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import ownerPic from "../assets/owner.jfif";
import showroomPic from "../assets/show2.jpeg";
import cust1 from "../assets/cus1.jpeg";
import cust2 from "../assets/cus2.jpeg";
import cust3 from "../assets/cus3.jpeg";
import cust4 from "../assets/cus4.jpeg";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function About() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const testimonials = [
    {
      img: cust1,
      name: "Sara Malik",
      feedback:
        "Best showroom experience ever. The staff helped me choose products!",
    },
    {
      img: cust2,
      name: "Ali Raza",
      feedback:
        "Authentic products and great service. Honest pricing and really helpful staff!",
    },
    {
      img: cust3,
      name: "Zainab Khan",
      feedback:
        "Authentic products and great service. Honest pricing and really helpful staff!",
    },
    {
      img: cust4,
      name: "Ali Raza",
      feedback:
        "Authentic products and great service. Honest pricing and really helpful staff!",
    },
    {
      img: cust2,
      name: "Ali Raza",
      feedback:
        "Authentic products and great service. Honest pricing and really helpful staff!",
    },
  ];

  return (
    <section className="text-gray-800">
      {/* Fullscreen Hero Showroom */}
      <div
        className="relative w-full overflow-hidden"
        style={{ height: "calc(100vh - 80px)" }} // Adjust 80px to your header height
      >
        <img
          src={showroomPic}
          alt="Showroom"
          className="w-full h-full object-cover"
        />

        {/* Overlay Text */}
        <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center px-6">
          <div className="text-center max-w-3xl">
            <h1 className="text-4xl tracking-wider sm:text-5xl md:text-6xl font-extrabold text-white mb-4">
              ABOUT US
            </h1>
            <p className="text-base mx-20 sm:text-lg md:text-xl text-gray-200">
              Your trusted destination for quality electronics and home
              appliances with exceptional service.
            </p>
          </div>
        </div>

        {/* Wavy SVG Divider at Bottom of Hero */}
        <div className="absolute bottom-0 w-full overflow-hidden leading-none">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1000 100"
            preserveAspectRatio="none"
            className="w-full h-32"
          >
            <path
              className="fill-gray-50"
              d="M737.9,94.7L0,0v100h1000V0L737.9,94.7z"
            ></path>
          </svg>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-gray-50 sm:px-6 md:px-8 lg:px-12.5 ">
        {/* Mission & Values Section */}
        <div className="max-w-6xl mx-10 py-12 sm:py-16 flex flex-col md:flex-row items-center gap-8 md:gap-12">
          {/* Left Text Section */}
          <div className="md:w-1/2 space-y-4 sm:space-y-6">
            <h2
              className="font-semibold text-gray-900"
              style={{ fontFamily: "Poppins, sans-serif", fontSize: "42px" }}
            >
              Our Mission & Vision
            </h2>

            <p className="text-gray-700 text-sm sm:text-base md:text-lg font-serif leading-relaxed"
            style={{ fontFamily: "Poppins, sans-serif", fontSize: "16px" }}>
              CH Tariq Corporation was founded with a clear vision: to provide
              high-quality electronics and home appliances while maintaining
              complete transparency and customer trust. We believe in building
              lasting relationships with our clients, ensuring every purchase
              brings satisfaction and confidence.
            </p>

            <p className="text-gray-700 text-sm sm:text-base md:text-lg font-serif leading-relaxed"
            style={{ fontFamily: "Poppins, sans-serif", fontSize: "16px" }}>
              Our mission is to combine quality products with exceptional
              service, making sure that our customers not only receive the best
              electronics but also an experience that exceeds expectations.
              Integrity, reliability, and customer happiness are at the heart of
              everything we do.
            </p>

            <p className="text-gray-700 text-sm sm:text-base md:text-lg font-serif leading-relaxed"
            style={{ fontFamily: "Poppins, sans-serif", fontSize: "16px" }}>
              We continuously innovate, carefully select our products, and train
              our team to deliver the best guidance, so every client finds
              exactly what they need. At CH Tariq Corporation, your trust is our
              greatest achievement.
            </p>
            <p className="text-gray-700 text-sm sm:text-base md:text-lg font-serif leading-relaxed"
            style={{ fontFamily: "Poppins, sans-serif", fontSize: "16px" }}>
              We continuously innovate, carefully select our products, and train
              our team to deliver the best guidance, so every client finds
              exactly what they need. At CH Tariq Corporation, your trust is our
              greatest achievement.
            </p>
            
          </div>

          {/* Right Image Section */}
       <div className="md:w-1/2 relative flex justify-start items-start mt-0 mb-16">
  {/* Wrapper to control layout */}
  <div className="relative w-full max-w-md aspect-3/4">

    {/* Owner Image - top */}
    <div className="absolute top-25 left-10 w-[75%] h-[45%] rounded-3xl overflow-hidden shadow-2xl z-20">
      <img
        src={ownerPic}
        alt="Owner"
        className="w-full h-full object-cover"
      />
    </div>

    {/* Showroom Image - bottom */}
    <div className="absolute bottom-10 left-40 right-0 w-[75%] h-[45%] rounded-3xl overflow-hidden shadow-xl z-10">
      <img
        src={showroomPic}
        alt="Showroom"
        className="w-full h-full object-cover"
      />
    </div>

  </div>
</div>


        </div>

        {/* Owner Profile Section */}
        <div className="max-w-5xl py-16 mx-auto flex flex-col md:flex-row items-center gap-8 sm:gap-10 ">
          <div className="md:w-1/2">
            <img
              src={ownerPic}
              alt="Owner"
              className="rounded-3xl shadow-xl w-full object-cover"
            />
          </div>
          <div className="md:w-1/2 space-y-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
              Meet the Owner
            </h2>
            <p className="text-gray-600 text-sm sm:text-base md:text-lg">
              <strong>Mr. Ahmed Khan</strong> established this business with a
              simple vision — provide high-quality electronics and appliances
              with honest pricing and exceptional service.
            </p>
            <p className="text-gray-600 text-sm sm:text-base md:text-lg">
              With over 15 years of experience, he believes in building genuine
              relationships and ensuring every customer leaves happy.
            </p>
          </div>
        </div>


{/* Partners Section */}
<div className="max-w-6xl  py-16 ">
 <h2
  className="font-black text-[38px] mb-16 leading-12 text-[#1a1a1a] text-center "
  style={{ fontFamily: "Poppins, sans-serif", wordSpacing: "5px" }}
>
  BOARD OF DIRECTORS
</h2>


  <div className="grid h-70 grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
    {/* Partner Card 1 */}
    <div className="relative rounded-2xl overflow-hidden shadow-lg cursor-pointer">
      <img src={ownerPic} alt="Partner 1" className="w-full h-70 object-cover" />
      <div className="absolute inset-0 bg-black bg-opacity-0 flex flex-col items-center justify-center text-center transition-all duration-300 group-hover:bg-opacity-60 group-hover:opacity-100 opacity-0">
        <h3 className="text-white text-lg font-semibold mb-2" style={{ fontFamily: "Poppins, sans-serif" }}>
          Ahmed Khan
        </h3>
        <p className="text-gray-200 text-sm px-4">
          Founder & CEO – 15+ years of experience in electronics and home appliances.
        </p>
      </div>
    </div>

    {/* Partner Card 2 */}
    <div className="relative rounded-2xl overflow-hidden shadow-lg cursor-pointer">
      <img src={showroomPic} alt="Partner 2" className="w-full h-80 object-cover" />
      <div className="absolute inset-0 bg-black bg-opacity-0 flex flex-col items-center justify-center text-center transition-all duration-300 group-hover:bg-opacity-60 group-hover:opacity-100 opacity-0">
        <h3 className="text-white text-lg font-semibold mb-2" style={{ fontFamily: "Poppins, sans-serif" }}>
          Sara Malik
        </h3>
        <p className="text-gray-200 text-sm px-4">
          Partner – Focused on customer relations and product selection.
        </p>
      </div>
    </div>

    {/* Partner Card 3 */}
    <div className="relative rounded-2xl overflow-hidden shadow-lg cursor-pointer">
      <img src={ownerPic} alt="Partner 3" className="w-full h-80 object-cover" />
      <div className="absolute inset-0 bg-black bg-opacity-0 flex flex-col items-center justify-center text-center transition-all duration-300 group-hover:bg-opacity-60 group-hover:opacity-100 opacity-0">
        <h3 className="text-white text-lg font-semibold mb-2" style={{ fontFamily: "Poppins, sans-serif" }}>
          Ali Raza
        </h3>
        <p className="text-gray-200 text-sm px-4">
          Partner – Expert in electronics service and support.
        </p>
      </div>
    </div>

    {/* Partner Card 4 */}
    <div className="relative rounded-2xl overflow-hidden shadow-lg cursor-pointer">
      <img src={cust2} alt="Partner 4" className="w-full h-80 object-cover" />
      <div className="absolute inset-0 bg-black bg-opacity-0 flex flex-col items-center justify-center text-center transition-all duration-300 group-hover:bg-opacity-60 group-hover:opacity-100 opacity-0">
        <h3 className="text-white text-lg font-semibold mb-2" style={{ fontFamily: "Poppins, sans-serif" }}>
          Zainab Khan
        </h3>
        <p className="text-gray-200 text-sm px-4">
          Partner – Specializes in product selection and customer satisfaction.
        </p>
      </div>
    </div>
  </div>
</div>


        {/* Customer Testimonials Carousel */}
        <div className="max-w-6xl mx-auto text-center mb-12 sm:mb-16 relative">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-6">
            What Our Customers Say
          </h3>

          <Carousel
            plugins={[Autoplay({ delay: 3000 })]}
            opts={{ loop: true }}
            className="relative"
          >
            <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 text-indigo-600 font-bold px-3 sm:px-4 py-2 bg-white rounded-full shadow hover:bg-gray-100 z-10">
              &lt;
            </CarouselPrevious>

            <CarouselContent className="flex gap-4 sm:gap-6 px-2 sm:px-4">
              {testimonials.map((t, index) => (
                <CarouselItem
                  key={index}
                  className="basis-full sm:basis-1/2 md:basis-1/3"
                >
                  <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg flex flex-col items-center">
                    <img
                      src={t.img}
                      alt={t.name}
                      className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover mb-3 sm:mb-4"
                    />
                    <h4 className="text-lg sm:text-xl font-semibold mb-1">
                      {t.name}
                    </h4>
                    <p className="text-gray-600 text-sm sm:text-base">
                      {t.feedback}
                    </p>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 text-indigo-600 font-bold px-3 sm:px-4 py-2 bg-white rounded-full shadow hover:bg-gray-100 z-10">
              &gt;
            </CarouselNext>
          </Carousel>
        </div>
      </div>

      {/* Call to Action */}
      <div className="max-w-7xl mt-12">
          <iframe
            title="Company Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.074546965879!2d71.7003556!3d29.38131!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x393b9160bb03a76f%3A0x3e7c59f179fd319f!2sCh%20Tariq%20Trading%20Corporation!5e0!3m2!1sen!2sPK!4v1704848456856"
            className="w-full h-120  shadow-lg"
            loading="lazy"
          ></iframe>
        </div>



    </section>
  );
}
