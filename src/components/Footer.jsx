import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/react.svg";
import tiktokIcon from "../assets/tik-tok .png";
import { FaWhatsapp } from "react-icons/fa";


export default function Footer() {
  return (
    <footer className="bg-[#0A0F24] text-white px-6 pt-14">
      <div className=" mx-15 max-w-7xl  grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo & Description */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <img className="w-6 h-6" src={logo} alt="Logo" />
            <h2 className="text-xl font-bold">CH Tariq Corporation</h2>
          </div>
          <p className="text-sm text-gray-200 leading-relaxed">
            CH Tariq Corporation has been delivering reliable electric bikes,
            home appliances, and lifestyle products for over 40 years, combining
            quality, innovation, and value. We make everyday life easier and
            more enjoyable with trusted solutions and a customer first approach.
          </p>
          <div className="flex justify-start items-start space-x-3 ">
            <a
              href="https://wa.me/923003373812"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-green-800 transition flex items-center justify-center"
            >
              <FaWhatsapp className="w-6 h-6" />
            </a>

            <a
              href="https://www.facebook.com/YourPageName"
              target="_blank"
              rel="noopener noreferrer"
              class="w-6 h-6 text-white hover:text-blue-800 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                class="w-6 h-6 object-contain"
              >
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.99H7.898v-2.888h2.54V9.692c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.464h-1.26c-1.243 0-1.63.772-1.63 1.562v1.875h2.773l-.443 2.888h-2.33v6.99C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
            <a
              href="https://www.tiktok.com/@chusmantariq4?_r=1&_t=ZS-93bZiwp2Ctm"
              target="_blank"
              rel="noopener noreferrer"
              className="w-6 h-6 text-white hover:text-white"
            >
              <img
                src={tiktokIcon}
                alt="TikTok"
                className="w-6 h-6 object-contain"
              />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-3 text-sm px-9">
          <h3 className="font-semibold text-white">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/about" className="text-gray-300 hover:text-white">
                Review Guidelines
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-gray-300 hover:text-white">
                Legal Disclaimer
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-gray-300 hover:text-white">
                Dispute Guidelines
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-gray-300 hover:text-white">
                Terms of Use
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-gray-300 hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-gray-300 hover:text-white">
                Data Collection Policy
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-gray-300 hover:text-white">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Legal & Trust */}
        <div className="space-y-3 text-sm">
          <h3 className="font-semibold text-white">Legal & Trust</h3>
          <p className="text-gray-200 leading-relaxed">
            CH Tariq Corporation operates with full legal compliance and
            transparent practices, ensuring trust and confidence for all
            customers. We prioritize integrity, accountability, safe and
            reliable products in every interaction.
          </p>
          <Link
            to="/about"
            className="text-blue-500 text-sm font-medium hover:underline"
          >
            Read In Detail
          </Link>
        </div>

        {
          <div className="space-y-3 text-sm ml-5">
            <h3 className="font-semibold text-white">Business Hours</h3>
            <p className="text-gray-300 leading-loose max-w-60 ">
              <div className="flex flex-row gap-5">
                <ul>
                  <li> Mon-Thur </li>
                  <li> Fri</li>
                  <li> Sat-Sun</li>
                </ul>
                <div>
                  <ul>
                    <li> 9:00 AM - 9:00 PM</li>
                    <li>9:00 AM - 12:00 PM</li>
                    <li> 9:00 AM - 9:00 PM </li>
                  </ul>
                </div>
              </div>
            </p>
          </div>
        }
      </div>

      {/* Bottom Copyright */}
      <div className="flex justify-between items-center border-t border-gray-700 mt-10 py-6 mx-6">
        <div className="text-xs text-gray-400">
          Copyright © 2026 CH Tariq Corporation. All Rights Reserved.
        </div>

        <ul className="flex space-x-6 text-xs text-gray-400">
          <li className="hover:text-white cursor-pointer">Privacy Policy</li>
          <li className="hover:text-white cursor-pointer">Terms of Service</li>
          <li className="hover:text-white cursor-pointer">Cookies Setting</li>
        </ul>
      </div>
    </footer>
  );
}
