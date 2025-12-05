"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogIn, Lock, User, ArrowRight } from "lucide-react";
import Link from "next/link";
import axios from "axios";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const res = await axios.post("https://fakestoreapi.com/auth/login", {
        username,
        password,
      });

      console.log("Token:", res.data.token);
      localStorage.setItem("token", res.data.token);
      router.push("/");
    } catch (err) {
      if (err.response) {
        setError(
          `Login failed: ${err.response.status} ${err.response.statusText}`
        );
      } else {
        setError("Login failed: Network error");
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
              <LogIn className="w-8 h-8 text-[var(--foreground)]" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-[var(--foreground)] mb-3">
            Welcome Back
          </h1>
          <p className="text-[var(--foreground)]/70">
            Sign in to your account to continue
          </p>
        </div>
        <form onSubmit={handleLogin} className="space-y-6">
          {error && (
            <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-600 text-sm">
              {error}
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
                placeholder="mor_2314"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-[var(--background)] border border-[var(--foreground)]/20 rounded-lg focus:outline-none focus:border-[var(--foreground)] focus:ring-2 focus:ring-[var(--foreground)]/20 text-[var(--foreground)] placeholder:text-[var(--foreground)]/50"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium text-[var(--foreground)]">
                Password
              </label>
              <button
                type="button"
                className="text-sm text-[var(--foreground)]/70 hover:text-[var(--foreground)] transition-colors"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                <Lock className="w-5 h-5 text-[var(--foreground)]/50" />
              </div>
              <input
                type="password"
                placeholder="83r5^_"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-[var(--background)] border border-[var(--foreground)]/20 rounded-lg focus:outline-none focus:border-[var(--foreground)] focus:ring-2 focus:ring-[var(--foreground)]/20 text-[var(--foreground)] placeholder:text-[var(--foreground)]/50"
                required
              />
            </div>
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              id="remember"
              className="w-4 h-4 text-[var(--foreground)] bg-[var(--background)] border-[var(--foreground)]/30 rounded focus:ring-[var(--foreground)]/20"
            />
            <label
              htmlFor="remember"
              className="ml-2 text-sm text-[var(--foreground)]/70"
            >
              Remember me for 30 days
            </label>
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-[var(--foreground)] text-[var(--background)] font-semibold rounded-lg hover:opacity-90 transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>{isLoading ? "Signing In..." : "Sign In"}</span>
            {!isLoading && <ArrowRight className="w-5 h-5" />}
          </button>
        </form>
        <div className="my-8 flex items-center">
          <div className="flex-grow border-t border-[var(--foreground)]/20"></div>
          <span className="mx-4 text-sm text-[var(--foreground)]/50">OR</span>
          <div className="flex-grow border-t border-[var(--foreground)]/20"></div>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-8">
          <button className="py-3 border border-[var(--foreground)]/20 rounded-lg hover:bg-[var(--foreground)]/5 transition-colors flex items-center justify-center space-x-2">
            <div className="w-5 h-5 bg-[var(--foreground)] rounded-full"></div>
            <span className="text-sm font-medium">Google</span>
          </button>
          <button className="py-3 border border-[var(--foreground)]/20 rounded-lg hover:bg-[var(--foreground)]/5 transition-colors flex items-center justify-center space-x-2">
            <div className="w-5 h-5 bg-[var(--foreground)] rounded-full"></div>
            <span className="text-sm font-medium">GitHub</span>
          </button>
        </div>

        <div className="text-center">
          <p className="text-[var(--foreground)]/70">
            Don't have an account?{" "}
            <Link
              href="/auth/register"
              className="text-[var(--foreground)] font-semibold hover:opacity-80 transition-opacity"
            >
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
