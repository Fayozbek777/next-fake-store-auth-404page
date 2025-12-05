"use client";

import React, { useEffect, useState } from "react";

export default function ProductPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchProducts() {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProducts(data);
    }
    fetchProducts();
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 bg-[var(--background)] text-[var(--foreground)]">
      <h1 className="text-2xl font-bold mb-6">Products</h1>

      {products.map((item) => (
        <div
          key={item.id}
          className="mb-4 p-4 border border-[var(--foreground)] rounded-lg shadow-sm"
        >
          <h2 className="font-semibold text-lg">{item.title}</h2>
          <p className="opacity-80 mb-2">{item.description}</p>
          <p className="font-bold">${item.price}</p>
        </div>
      ))}
    </div>
  );
}
