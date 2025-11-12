import React from "react";
import BookingForm from "./components/BookingForm";

export default function App() {
  return (
    <div className="app">
      <header className="site-header" role="banner">
        <div className="container">
          <h1 className="brand">Little Lemon</h1>
          <nav aria-label="Main Navigation">
            <a href="#booking">Book a table</a>
            <a href="#about">About</a>
          </nav>
        </div>
      </header>

      <main>
        <section id="booking" className="container">
          <h2>Book a Table</h2>
          <BookingForm />
        </section>

        <section id="about" className="container">
          <h2>About Little Lemon</h2>
          <p>
            Little Lemon is a cozy neighborhood restaurant serving fresh,
            seasonal dishes. This sample app demonstrates a booking form with
            validation and accessibility features.
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>&copy; Little Lemon - Sample Project</p>
        </div>
      </footer>
    </div>
  );
}
