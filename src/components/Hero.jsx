
import React from 'react';

import { FiArrowRight } from 'react-icons/fi';

function Hero() {

  return (

    <section className="bg-[#f6eee3]">

      <div className="max-w-7xl mx-auto px-5 py-16 md:py-24">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div>

            <span className="inline-block bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Welcome to BookWorld
            </span>

            <h1 className="text-4xl md:text-6xl font-bold text-slate-800 leading-tight">

              Discover Your Next

              <span className="text-orange-500">
                {' '}Favorite Book
              </span>

            </h1>

            <p className="text-slate-600 mt-6 text-lg leading-8 max-w-lg">

              Explore thousands of amazing books.
              Find inspiration, knowledge and stories
              that stay with you forever.

            </p>

            <div className="flex flex-wrap gap-4 mt-8">

              <a
                href="#books"
                className="bg-orange-500 hover:bg-orange-600 text-white px-7 py-3 rounded-lg font-semibold flex items-center gap-2 transition"
              >

                Shop Now

                <FiArrowRight />

              </a>

              <a
                href="#categories"
                className="border border-slate-400 text-slate-700 hover:bg-white px-7 py-3 rounded-lg font-semibold transition"
              >

                Explore Categories

              </a>

            </div>

            {/* Statistics */}
            <div className="flex gap-10 mt-12">

              <div>

                <h3 className="text-2xl font-bold text-slate-800">
                  10K+
                </h3>

                <p className="text-sm text-slate-500">
                  Happy Readers
                </p>

              </div>

              <div>

                <h3 className="text-2xl font-bold text-slate-800">
                  5K+
                </h3>

                <p className="text-sm text-slate-500">
                  Books Available
                </p>

              </div>

              <div>

                <h3 className="text-2xl font-bold text-slate-800">
                  4.9
                </h3>

                <p className="text-sm text-slate-500">
                  Customer Rating
                </p>

              </div>

            </div>

          </div>

          {/* Right Image */}
          <div className="flex justify-center">

            <img
              src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900"
              alt="Beautiful bookstore"
              className="w-full max-w-lg h-[350px], md:h-[470px],object-cover rounded-2xl shadow-xl"
            />

          </div>

        </div>

      </div>

    </section>

  );

}

export default Hero;
