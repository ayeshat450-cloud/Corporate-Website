import React from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
  FaFacebook,
  FaInstagram,
  FaTiktok,
} from "react-icons/fa";
import tiktokIcon from "../assets/tik-tok .png";
import showroomPic from "../assets/show2.jpeg";

export default function Contact() {
  return (
    <>
    <section className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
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
              CONTACT US
            </h1>
            
          </div>
          { <div className="absolute bottom-0 w-full overflow-hidden leading-none">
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
         </div> }
        </div>        
      </div>

      {/* Contact Info Section */}
      <section className="bg-gray-50 min-h-screen pt-16">
        <div className="max-w-7xl mx-10 px-6 grid md:grid-cols-2 gap-12">
          {/* Left: Company Info */}
          <div className="space-y-6 py-8">
            <h1 className="text-3xl md:text-4xl font-bold text-black tracking-normal"
            style={{ fontFamily: "Poppins, Sans-serif", wordSpacing: "2px" }}>
              CH TARIQ CORPORATION
            </h1>

            <div className="space-y-1 ">
              {/* Address */}
              <div className="flex items-center font-medium leading-0 space-x-3 text-black"
               style={{ fontFamily: "Poppins, Sans-serif", wordSpacing: "2px" }}>
                <FaMapMarkerAlt className="text-blue-700 text-xl h-3.5 w-3.5" />
                <p>Hasilpur road, near Maila gali, 63100, Pakistan</p>
              </div>

              {/* Phone */}
              <a
                href="tel:+923003373812"
                target="_blank"
                rel="noopener noreferrer"
                className="flex mt-3 items-center space-x-3 text-black hover:opacity-80 "
                 style={{ fontFamily: "Poppins, Sans-serif", wordSpacing: "0px" }}
              >
                <FaPhoneAlt className="text-blue-700 text-xl h-3.5 w-3.5" />
                <p>+92 300 3373812</p>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/923003373812"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center font-medium space-x-3 text-black hover:opacity-80"
                 style={{ fontFamily: "Poppins, Sans-serif", wordSpacing: "0px" }}
              >
                <FaWhatsapp className="text-2xl text-blue-700 h-3.5 w-3.5" />
                <p>+92 300 3373812</p>
              </a>

            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-white shadow-lg rounded-xl my-8 "
           style={{ fontFamily: "Poppins, Sans-serif", wordSpacing: "2px" }}>
           
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name"
                className="border rounded-md px-4 py-2 w-full focus:ring-2 focus:ring-orange-400 outline-none"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="border rounded-md px-4 py-2 w-full focus:ring-2 focus:ring-orange-400 outline-none"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="border rounded-md px-4 py-2 w-full focus:ring-2 focus:ring-orange-400 outline-none"
              />
              <input
                type="text"
                placeholder="Phone Number"
                className="border rounded-md px-4 py-2 w-full focus:ring-2 focus:ring-orange-400 outline-none"
              />

              <textarea
                rows="5"
                placeholder="Message"
                className="border rounded-lg p-3 md:col-span-2 focus:ring-2 focus:ring-orange-400 outline-none"
              ></textarea>

              <button
                type="submit"
                className="md:col-span-2 bg-green-700 text-white py-3 rounded-lg font-medium hover:bg-green-900 transition"
              >
                Send
              </button>
            </form>
          </div>
        </div>

        {/* Map */}
        <div className="max-w-7xl   mt-12">
          <iframe
            title="Company Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.074546965879!2d71.7003556!3d29.38131!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x393b9160bb03a76f%3A0x3e7c59f179fd319f!2sCh%20Tariq%20Trading%20Corporation!5e0!3m2!1sen!2sPK!4v1704848456856"
            className="w-full h-120  shadow-lg"
            loading="lazy"
          ></iframe>
        </div>
        
      </section>
      
    </section>
    <div className="flex px-15 bg-black border-t border-gray-700 justify-between items-center py-1 ">
                <div className=" text-center text-xs text-gray-400  ">
                  Copyright © 2026 CH Tariq Corporation. All Rights Reserved.
                </div>
                <div className="flex justify-between items-center space-x-4 ml-auto">
                  <a
                    href="https://wa.me/923003373812"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-green-800 transition"
                  >
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="currentColor" 
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M20.52 3.48C18.15 1.1 15.02 0 12 0 5.37 0 0 5.37 0 12c0 2.11.55 4.17 1.6 5.98L0 24l6.27-1.57A11.94 11.94 0 0012 24c6.63 0 12-5.37 12-12 0-3.02-1.1-6.15-3.48-8.52zM12 22.09c-1.92 0-3.82-.5-5.47-1.44l-.39-.23-3.73.94.99-3.62-.25-.38A9.96 9.96 0 012 12c0-5.52 4.48-10 10-10 2.68 0 5.19 1.04 7.07 2.93 1.88 1.88 2.93 4.39 2.93 7.07 0 5.52-4.48 10-10 10z" />
                      <path d="M17.23 14.86c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.6.07-.27-.14-1.14-.42-2.17-1.34-.8-.71-1.34-1.57-1.5-1.85-.16-.27-.02-.42.12-.56.12-.12.27-.32.41-.48.14-.16.18-.27.27-.46.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.02-.22-.53-.44-.46-.61-.47-.16-.01-.34-.01-.52-.01s-.48.07-.73.34c-.25.27-.96.94-.96 2.28 0 1.34.98 2.64 1.12 2.82.14.18 1.94 2.96 4.7 4.16.66 .28 1.17 .45 1.57 .58 .66 .22 1.27 .19 1.75 .12 .53-.08 1.6-.65 1.83-1.28 .22-.63 .22 -1.17 .15 -1.28 -.07-.11 -.25-.18 -.52-.32z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.facebook.com/YourPageName"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-5 h-5 text-white hover:text-blue-800 transition-colors"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      class="w-5 h-5 object-contain"
                    >
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.99H7.898v-2.888h2.54V9.692c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.464h-1.26c-1.243 0-1.63.772-1.63 1.562v1.875h2.773l-.443 2.888h-2.33v6.99C18.343 21.128 22 16.991 22 12z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.tiktok.com/@chusmantariq4?_r=1&_t=ZS-93bZiwp2Ctm"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-5 h-5 text-gray-300 hover:text-white"
                  >
                    <img
                      src={tiktokIcon}
                      alt="TikTok"
                      className="w-5 h-5 object-contain"
                    />
                  </a>
                </div>
              </div>
  </>);
}
