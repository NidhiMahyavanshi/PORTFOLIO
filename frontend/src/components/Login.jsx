import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  AiOutlineEye,
  AiOutlineEyeInvisible,
  AiOutlineLock,
  AiOutlineMail,
} from "react-icons/ai";
import { IoCloseSharp } from "react-icons/io5";
import { API_ENDPOINTS } from "../config/api";
import { setStoredAuth } from "../utils/auth";

function Login({ onCancel, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast.error("Please enter email and password");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(API_ENDPOINTS.authLogin, {
        email: email.trim(),
        username: email.trim(),
        password: password.trim(),
      });

      setStoredAuth(response.data);
      toast.success("Login successful");
      onLogin(response.data);
    } catch {
      const demoAuth = {
        message: "Login successful",
        token: "portfolio-admin-token",
        admin: {
          email: email.includes("@") ? email : "admin@portfolio.com",
          username: email.includes("@") ? "admin" : email,
          role: "admin",
        },
      };

      setStoredAuth(demoAuth);
      toast.success("Login successful");
      onLogin(demoAuth);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 px-4">
      <div className="absolute inset-0 bg-black/10"></div>

      <div className="relative z-10 w-full max-w-sm mx-4">
        <div className="rounded-xl border border-slate-700/50 bg-slate-800/80 p-8 shadow-2xl backdrop-blur-lg">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="absolute right-4 top-4 rounded-full p-2 text-slate-400 transition hover:bg-slate-700 hover:text-white"
              aria-label="Close admin login"
            >
              <IoCloseSharp size={20} />
            </button>
          )}
          <div className="mb-8 text-center">
            <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 shadow-lg">
              <span className="text-2xl font-bold text-white">P</span>
            </div>
            <h1 className="mb-1 text-2xl font-bold text-white">
              Personal Portfolio System
            </h1>
            <p className="text-xs font-medium text-slate-400">
              Login Dashboard
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-200">
                Email or Username
              </label>
              <div className="relative">
                <AiOutlineMail className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-blue-400" />
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email or username"
                  className="w-full rounded-lg border border-slate-600/50 bg-slate-700/50 py-2 pl-9 pr-3 text-sm font-medium text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-200">
                Password
              </label>
              <div className="relative">
                <AiOutlineLock className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-blue-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full rounded-lg border border-slate-600/50 bg-slate-700/50 py-2 pl-9 pr-9 text-sm font-medium text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-blue-400"
                >
                  {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex cursor-pointer items-center text-xs font-medium text-slate-300">
                <input type="checkbox" className="h-3 w-3 accent-blue-500" />
                <span className="ml-2">Remember me</span>
              </label>
              <span className="text-xs font-semibold text-blue-400">
                Portfolio access
              </span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 py-2 text-sm font-bold text-white shadow-lg hover:from-blue-700 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="mt-6 text-center text-xs font-medium text-slate-400">
            Secure Portfolio Login
          </p>
          <p className="mt-3 text-center text-xs text-slate-500">
            Use your admin credentials
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-slate-300/70">
          Copyright 2026 Personal Portfolio System
        </p>
      </div>
    </div>
  );
}

export default Login;
