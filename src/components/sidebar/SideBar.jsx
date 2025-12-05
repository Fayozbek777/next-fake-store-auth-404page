"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";

export default function SideBar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/product" },
    { name: "Users", href: "/users" },
    { name: "Carts", href: "/cart" },
    { name: "Settings", href: "/settings" },
    { name: "Login Page", href: "/auth" },
  ];

  return (
    <div>
      <div className="md:hidden p-4 flex justify-between items-center bg-black text-white">
        <h1 className="font-bold text-lg">Menu</h1>
        <button onClick={() => setOpen(!open)}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
      <div
        className={`
          fixed top-0 left-0 h-full bg-neutral-900 text-white
          w-64 p-6 flex flex-col gap-4 shadow-xl
          transition-transform duration-300 z-50
          ${open ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0  /* Desktopda doim ko‘rinadi */
        `}
      >
        <h2 className="text-xl font-bold mb-4">Dashboard</h2>

        <nav className="flex flex-col gap-3">
          {links.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="p-2 rounded-md hover:bg-neutral-700 transition"
            >
              {item.name}
            </a>
          ))}
        </nav>
      </div>
      {open && (
        <div
          className="fixed inset-0 bg-black/40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </div>
  );
}
