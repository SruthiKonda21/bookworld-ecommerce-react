
import React, { useState } from 'react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BookSection from './components/BookSection';
import Footer from './components/Footer';

function App() {

  // Search state
  const [searchText, setSearchText] = useState('');

  // Cart state
  const [cart, setCart] = useState([]);

  // Cart visibility
  const [showCart, setShowCart] = useState(false);

  // Add book to cart
  function addToCart(book) {

    setCart((previousCart) => {

      const existingBook = previousCart.find(
        (item) => item.id === book.id
      );

      if (existingBook) {

        return previousCart.map((item) => {

          if (item.id === book.id) {

            return {
              ...item,
              quantity: item.quantity + 1
            };

          }

          return item;

        });

      }

      return [
        ...previousCart,
        {
          ...book,
          quantity: 1
        }
      ];

    });

  }

  // Calculate cart quantity
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate total price
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Remove book from cart
  function removeFromCart(bookId) {

    setCart((previousCart) => {

      return previousCart.filter(
        (item) => item.id !== bookId
      );

    });

  }

  return (

    <div className="min-h-screen">

      {/* Navbar */}
      <Navbar
        cartCount={cartCount}
        searchText={searchText}
        setSearchText={setSearchText}
        setShowCart={setShowCart}
      />

      {/* Shopping Cart */}
      {showCart && (

        <div className="bg-white shadow-lg border-b p-5 sticky top-[65px], z-40">

          <div className="max-w-7xl mx-auto">

            <div className="flex justify-between items-center mb-5">

              <h2 className="text-xl font-bold">
                Your Shopping Cart
              </h2>

              <button
                onClick={() => setShowCart(false)}
                className="text-orange-500 font-semibold"
              >
                Close
              </button>

            </div>

            {cart.length === 0 ? (

              <p className="text-slate-500 py-5">
                Your cart is empty. Explore our books!
              </p>

            ) : (

              <>

                {cart.map((item) => (

                  <div
                    key={item.id}
                    className="flex justify-between items-center border-b py-3 gap-3"
                  >

                    <div>

                      <h3 className="font-semibold">
                        {item.title}
                      </h3>

                      <p className="text-sm text-slate-500">
                        ₹{item.price} × {item.quantity}
                      </p>

                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 text-sm"
                    >
                      Remove
                    </button>

                  </div>

                ))}

                <div className="flex justify-between items-center mt-5">

                  <h3 className="font-bold text-lg">
                    Total: ₹{cartTotal}
                  </h3>

                  <button
                    className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600"
                    onClick={() => alert('Checkout feature coming soon!')}
                  >
                    Proceed to Checkout
                  </button>

                </div>

              </>

            )}

          </div>

        </div>

      )}

      {/* Hero Section */}
      <Hero />

      {/* Books Section */}
      <BookSection
        addToCart={addToCart}
        searchText={searchText}
      />

      {/* About Section */}
      <section id="about" className="bg-[#f6eee3] py-16 px-5">

        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-3xl font-bold text-slate-800">
            About BookWorld
          </h2>

          <p className="text-slate-600 leading-8 mt-5">
            At BookWorld, we believe every book opens a new world.
            Our mission is to make reading accessible and enjoyable
            by bringing wonderful books to readers everywhere.
          </p>

        </div>

      </section>

      {/* Footer */}
      <Footer />

    </div>

  );

}

export default App;
