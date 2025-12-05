"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, UserPlus, Mail, Lock, User } from "lucide-react";
import axios from "axios";

export default function RegisterPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsLoading(true);

    try {
      const res = await axios.post("https://fakestoreapi.com/users", {
        email,
        username,
        password,
      });

      console.log("User created:", res.data);
      setSuccess("Account created successfully!");
      setTimeout(() => {
        router.push("/auth");
      }, 2000);
    } catch (err) {
      if (err.response) {
        setError(
          `Registration failed: ${err.response.status} ${err.response.statusText}`
        );
      } else {
        setError("Registration failed: Network error");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--background)] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-[var(--foreground)]/10 flex items-center justify-center">
              <UserPlus className="w-8 h-8 text-[var(--foreground)]" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-[var(--foreground)] mb-3">
            Create Account
          </h1>
          <p className="text-[var(--foreground)]/70">
            Join our community and get started
          </p>
        </div>
        <form onSubmit={handleRegister} className="space-y-6">
          {error && (
            <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-600 text-sm">
              {error}
            </div>
          )}

          {success && (
            <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20 text-green-600 text-sm">
              {success}
            </div>
          )}
          <div className="space-y-2">
            <label className="text-sm font-medium text-[var(--foreground)]">
              Username
            </label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                <User className="w-5 h-5 text-[var(--foreground)]/50" />
              </div>
              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-[var(--background)] border border-[var(--foreground)]/20 rounded-lg focus:outline-none focus:border-[var(--foreground)] focus:ring-2 focus:ring-[var(--foreground)]/20 text-[var(--foreground)] placeholder:text-[var(--foreground)]/50"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-[var(--foreground)]">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                <Mail className="w-5 h-5 text-[var(--foreground)]/50" />
              </div>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-[var(--background)] border border-[var(--foreground)]/20 rounded-lg focus:outline-none focus:border-[var(--foreground)] focus:ring-2 focus:ring-[var(--foreground)]/20 text-[var(--foreground)] placeholder:text-[var(--foreground)]/50"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-[var(--foreground)]">
              Password
            </label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                <Lock className="w-5 h-5 text-[var(--foreground)]/50" />
              </div>
              <input
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-[var(--background)] border border-[var(--foreground)]/20 rounded-lg focus:outline-none focus:border-[var(--foreground)] focus:ring-2 focus:ring-[var(--foreground)]/20 text-[var(--foreground)] placeholder:text-[var(--foreground)]/50"
                required
                minLength={6}
              />
            </div>
            <p className="text-xs text-[var(--foreground)]/50">
              Must be at least 6 characters long
            </p>
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-[var(--foreground)] text-[var(--background)] font-semibold rounded-lg hover:opacity-90 transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>{isLoading ? "Creating Account..." : "Create Account"}</span>
            {!isLoading && <ArrowRight className="w-5 h-5" />}
          </button>
        </form>
        <div className="mt-8 text-center">
          <p className="text-[var(--foreground)]/70">
            Already have an account?{" "}
            <button
              onClick={() => router.push("/auth")}
              className="text-[var(--foreground)] font-semibold hover:opacity-80 transition-opacity"
            >
              Sign In
            </button>
          </p>
        </div>
        <div className="mt-6 text-center">
          <p className="text-xs text-[var(--foreground)]/50">
            By creating an account, you agree to our{" "}
            <button className="hover:underline">Terms of Service</button> and{" "}
            <button className="hover:underline">Privacy Policy</button>
          </p>
        </div>
      </div>
    </div>
  );
}
