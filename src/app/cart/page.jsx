"use client";

import React, { useEffect, useState } from "react";

export default function CartsPage() {
  const [carts, setCarts] = useState([]);

  useEffect(() => {
    async function fetchCarts() {
      const res = await fetch("https://fakestoreapi.com/carts");
      const data = await res.json();
      setCarts(data);
    }
    fetchCarts();
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 bg-[var(--background)] text-[var(--foreground)]">
      <h1 className="text-2xl font-bold mb-6">Carts</h1>

      {carts.map((cart) => (
        <div
          key={cart.id}
          className="mb-4 p-4 border border-[var(--foreground)] rounded-lg shadow-sm"
        >
          <p className="font-semibold">User ID: {cart.userId}</p>
          <p>Date: {cart.date}</p>

          <h3 className="font-medium mt-2">Products:</h3>
          <ul className="ml-4">
            {cart.products.map((p) => (
              <li key={p.productId}>
                Product ID: {p.productId} — Quantity: {p.quantity}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
