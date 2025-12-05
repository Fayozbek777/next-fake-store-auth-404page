"use client";

import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-[var(--background)] text-[var(--foreground)] border-b border-[var(--foreground)] p-4 shadow-sm">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">My App</h1>

        <ul className="flex gap-6">
          <li className="hover:opacity-60 cursor-pointer">Products</li>
          <li className="hover:opacity-60 cursor-pointer">Users</li>
          <li className="hover:opacity-60 cursor-pointer">Carts</li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
