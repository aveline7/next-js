"use client";

import { useState } from "react";

export default function Home() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <>
      <header className="site-header">
        <nav aria-label="Main navigation">
          <ul>
            <li>Menu</li>
            <li>About Us</li>
            <li>Log In</li>
          </ul>
        </nav>
      </header>

      <main className="profile-page">
        <h1>Профиль пользователя</h1>
        <p className="cart-count">Items in cart: {cartCount}</p>
        <div className="cart-controls">
          <button type="button" onClick={() => setCartCount((count) => count + 1)}>
            +1
          </button>
          <button
            type="button"
            onClick={() => setCartCount((count) => Math.max(0, count - 1))}
          >
            -1
          </button>
          <button type="button" onClick={() => setCartCount(0)}>
            Reset
          </button>
        </div>
      </main>
    </>
  );
}
