import React from "react";
import { assets } from "../assets/assets"; // Adjust based on your actual logo path

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-700 py-10 px-6 md:px-20 lg:px-32">
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Logo + About */}
        <div>
          <img src={assets.logo} alt="Logo" className="w-28 mb-4 bg-black" />
          <p className="text-sm">
            Building dreams one home at a time. Let’s help you find your next property today.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#Home" className="hover:underline">Home</a></li>
            <li><a href="#Projects" className="hover:underline">Projects</a></li>
            <li><a href="#Testimonials" className="hover:underline">Testimonials</a></li>
            <li><a href="#Contact" className="hover:underline">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact</h3>
          <ul className="text-sm space-y-2">
            <li>Email: support@estate.com</li>
            <li>Phone: +91 98765 43210</li>
            <li>Location: Ahmedabad, Gujarat</li>
          </ul>
        </div>

        {/* Social Media (Optional) */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
          <div className="flex gap-4">
            <a href="#" aria-label="Facebook">
              <img src={assets.facebook} alt="Facebook" className="w-5 h-5" />
            </a>
            <a href="#" aria-label="Instagram">
              <img src={assets.instagram} alt="Instagram" className="w-5 h-5" />
            </a>
            <a href="#" aria-label="Twitter">
              <img src={assets.yt} alt="Twitter" className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="text-center text-sm text-gray-500 mt-10 border-t pt-6">
        © {new Date().getFullYear()} Parth Parmar. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
