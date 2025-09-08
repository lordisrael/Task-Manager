"use client";
import { useState } from "react";
import { login } from "@/lib/api";
import { setToken } from "@/lib/auth";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await login({ email, password });
      setToken(res.token);
      window.location.href = "/dashboard";
    } catch (err: any) {
      // Try to parse error response and show 'message' if available
      let errorMsg = "Login failed";
      if (err?.message) {
        try {
          const parsed = JSON.parse(err.message);
          errorMsg = parsed.message || errorMsg;
        } catch {
          errorMsg = err.message;
        }
      }
      setError(errorMsg);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        type="email"
        placeholder="Email"
        className="border p-2 w-full"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        className="border p-2 w-full"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {error && <p className="text-red-500">{error}</p>}
      <button type="submit" className="bg-green-500 text-white px-4 py-2">
        Login
      </button>
    </form>
  );
}
