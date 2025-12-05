"use client";

import React, { useEffect, useState } from "react";

export default function UsersPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function fetchUsers() {
      const res = await fetch("https://fakestoreapi.com/users");
      const data = await res.json();
      setUsers(data);
    }
    fetchUsers();
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 bg-[var(--background)] text-[var(--foreground)]">
      <h1 className="text-2xl font-bold mb-6">Users</h1>

      {users.map((user) => (
        <div
          key={user.id}
          className="mb-5 p-4 border border-[var(--foreground)] rounded-md shadow-sm"
        >
          <h3 className="text-lg font-medium mb-1">
            {user.name.firstname} {user.name.lastname}
          </h3>

          <p className="mb-2 opacity-80">
            <strong>Username:</strong> {user.username}
          </p>

          <p className="opacity-70">
            <strong>Email:</strong> {user.email}
          </p>

          <p className="opacity-70">
            <strong>Phone:</strong> {user.phone}
          </p>

          <p className="opacity-70">
            <strong>Address:</strong> {user.address.city}, {user.address.street}{" "}
            {user.address.number}
          </p>
        </div>
      ))}
    </div>
  );
}
