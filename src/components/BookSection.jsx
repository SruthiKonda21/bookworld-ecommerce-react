
import React, { useState } from 'react';

import {
  FiShoppingCart,
  FiStar
} from 'react-icons/fi';

// Book information
const books = [
  {
    id: 1,
    title: 'Atomic Habits',
    author: 'James Clear',
    price: 450,
    category: 'Self Help',
    rating: 4.8,
    image: 'https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg'
  },
  {
    id: 2,
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    price: 350,
    category: 'Fiction',
    rating: 4.7,
    image: 'https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg'
  },
  {
    id: 3,
    title: 'Rich Dad Poor Dad',
    author: 'Robert Kiyosaki',
    price: 399,
    category: 'Business',
    rating: 4.6,
    image: 'https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg'
  },
  {
    id: 4,
    title: 'Ikigai',
    author: 'Hector Garcia',
    price: 299,
    category: 'Self Help',
    rating: 4.5,
    image: 'https://covers.openlibrary.org/b/isbn/9780143130727-L.jpg'
  },
  {
    id: 5,
    title: 'Deep Work',
    author: 'Cal Newport',
    price: 499,
    category: 'Business',
    rating: 4.8,
    image: 'https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg'
  },
  {
    id: 6,
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    price: 399,
    category: 'Business',
    rating: 4.9,
    image: 'https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg'
  }
];

function BookSection({ addToCart, searchText }) {

  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    'Fiction',
    'Self Help',
    'Business'
  ];

  // Filter books based on category and search
  const filteredBooks = books.filter((book) => {

    const matchesCategory =
      selectedCategory === 'All' ||
      book.category === selectedCategory;

    const matchesSearch =
      book.title.toLowerCase().includes(searchText.toLowerCase()) ||
      book.author.toLowerCase().includes(searchText.toLowerCase());

    return matchesCategory && matchesSearch;

  });

  return (

    <section id="books" className="max-w-7xl mx-auto px-5 py-20">

      {/* Section Heading */}
      <div className="text-center mb-10">

        <p className="text-orange-500 font-semibold mb-2">
          OUR COLLECTION
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
          Featured Books
        </h2>

        <p className="text-slate-500 mt-3">
          Explore our handpicked collection of popular books.
        </p>

      </div>

      {/* Categories */}
      <div id="categories" className="flex flex-wrap justify-center gap-3 mb-10">

        {categories.map((category) => (

          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-2 rounded-full text-sm font-semibold transition ${
              selectedCategory === category
                ? 'bg-orange-500 text-white'
                : 'bg-white border border-gray-200 text-slate-600 hover:border-orange-400'
            }`}
          >

            {category}

          </button>

        ))}

      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">

        {filteredBooks.map((book) => (

          <div
            key={book.id}
            className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition overflow-hidden group"
          >

            {/* Book Image */}
            <div className="bg-[#f6eee3] h-64 flex items-center justify-center p-6">

              <img
                src={book.image}
                alt={book.title}
                className="h-full max-w-full object-contain shadow-lg group-hover:scale-105 transition duration-300"
              />

            </div>

            {/* Book Details */}
            <div className="p-5">

              <p className="text-xs text-orange-500 font-semibold uppercase">
                {book.category}
              </p>

              <h3 className="text-lg font-bold text-slate-800 mt-2">
                {book.title}
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                By {book.author}
              </p>

              {/* Rating */}
              <div className="flex items-center gap-1 mt-3">

                <FiStar className="text-yellow-500 fill-yellow-500" />

                <span className="text-sm text-slate-600">
                  {book.rating}
                </span>

              </div>

              {/* Price and Button */}
              <div className="flex items-center justify-between mt-5">

                <h3 className="text-xl font-bold text-slate-800">
                  ₹{book.price}
                </h3>

                <button
                  onClick={() => addToCart(book)}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition"
                >

                  <FiShoppingCart />

                  Add

                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

      {/* No Books Found */}
      {filteredBooks.length === 0 && (

        <p className="text-center text-slate-500 py-12">
          No books found. Try another search.
        </p>

      )}

    </section>

  );

}

export default BookSection;
