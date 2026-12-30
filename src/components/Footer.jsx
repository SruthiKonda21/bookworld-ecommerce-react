
import React from 'react';

import {
  FiBookOpen,
  FiFacebook,
  FiInstagram,
  FiTwitter
} from 'react-icons/fi';

function Footer() {

  return (

    <footer id="contact" className="bg-slate-900 text-white">

      <div className="max-w-7xl mx-auto px-5 py-14">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>

            <div className="flex items-center gap-2">

              <FiBookOpen className="text-orange-400 text-3xl" />

              <h2 className="text-2xl font-bold">
                Book<span className="text-orange-400">World</span>
              </h2>

            </div>

            <p className="text-slate-400 text-sm leading-7 mt-5">
              Your one-stop destination for discovering
              amazing books and unforgettable stories.
            </p>

            <div className="flex gap-4 mt-5 text-xl">

              <FiFacebook className="hover:text-orange-400 cursor-pointer" />

              <FiInstagram className="hover:text-orange-400 cursor-pointer" />

              <FiTwitter className="hover:text-orange-400 cursor-pointer" />

            </div>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="font-bold text-lg mb-5">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-slate-400 text-sm">

              <a href="#" className="hover:text-orange-400">Home</a>

              <a href="#books" className="hover:text-orange-400">Books</a>

              <a href="#categories" className="hover:text-orange-400">Categories</a>

              <a href="#about" className="hover:text-orange-400">About Us</a>

            </div>

          </div>

          {/* Categories */}
          <div>

            <h3 className="font-bold text-lg mb-5">
              Categories
            </h3>

            <div className="flex flex-col gap-3 text-slate-400 text-sm">

              <a href="#books" className="hover:text-orange-400">Fiction</a>

              <a href="#books" className="hover:text-orange-400">Self Help</a>

              <a href="#books" className="hover:text-orange-400">Business</a>

              <a href="#books" className="hover:text-orange-400">Education</a>

            </div>

          </div>

          {/* Contact */}
          <div>

            <h3 className="font-bold text-lg mb-5">
              Contact Us
            </h3>

            <p className="text-slate-400 text-sm leading-7">
              Email: support@bookworld.com
            </p>

            <p className="text-slate-400 text-sm mt-2">
              Phone: +91 00000000000
            </p>

            <p className="text-slate-400 text-sm mt-2">
              India
            </p>

          </div>

        </div>

        <div className="border-t border-slate-700 mt-12 pt-6 text-center">

          <p className="text-slate-400 text-sm">
            © 2026 BookWorld. All rights reserved.
          </p>

        </div>

      </div>

    </footer>

  );

}

export default Footer;
