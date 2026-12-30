
import React from 'react';

import {
  FiSearch,
  FiShoppingBag,
  FiBookOpen
} from 'react-icons/fi';

function Navbar({
  cartCount,
  searchText,
  setSearchText,
  setShowCart
}) {
  return (

    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-5 py-4">

        <div className="flex items-center justify-between gap-5">

          {/* Logo */}
          <a href="#" className="flex items-center gap-2">

            <FiBookOpen className="text-3xl text-orange-500" />

            <h1 className="text-2xl font-bold text-slate-800">
              Book<span className="text-orange-500">World</span>
            </h1>

          </a>

          {/* Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">

            <a href="#" className="text-orange-500 font-semibold">
              Home
            </a>

            <a href="#books" className="text-slate-600 hover:text-orange-500">
              Books
            </a>

            <a href="#categories" className="text-slate-600 hover:text-orange-500">
              Categories
            </a>

            <a href="#about" className="text-slate-600 hover:text-orange-500">
              About
            </a>

            <a href="#contact" className="text-slate-600 hover:text-orange-500">
              Contact
            </a>

          </div>

          {/* Search and Cart */}
          <div className="flex items-center gap-4">

            <div className="hidden sm:flex items-center bg-gray-100 rounded-full px-4 py-2">

              <FiSearch className="text-gray-500" />

              <input
                type="text"
                placeholder="Search books..."
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                className="bg-transparent outline-none pl-2 w-32 md:w-40 text-sm"
              />

            </div>


            <button
            className="relative text-2xl text-slate-700"
            onClick={() => setShowCart((previous) => !previous)}
            aria-label="Open shopping cart">
            <FiShoppingBag />
            <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
            </span>
            </button>

          </div>

        </div>

      </div>

    </nav>

  );

}

export default Navbar;
