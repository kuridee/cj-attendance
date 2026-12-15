"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import users from "../data/users.json";

export default function LoginPage() {
    const router = useRouter();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    // Ensure button is never stuck disabled when returning from router cache
    useEffect(() => {
        setLoading(false);
    }, []);

    const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        const user = users.find(
            (u) =>
                u.username === username.trim() &&
                u.password === password
        );

        if (user) {
            // Change "/home" to "/" if your attendance page is app/page.tsx
            router.replace("/home");
        } else {
            setError("Invalid username or password.");
            setLoading(false);
        }
    };
    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F5F7FA] px-4 py-10">

            {/* Background Decorations */}
            <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />
            <div className="absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-blue-300/20 blur-3xl" />

            {/* Login Container */}
            <div className="relative z-10 w-full max-w-md">

                {/* Branding */}
              

                {/* Login Card */}
                <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-xl shadow-gray-200/60 sm:p-10">

                    {/* Heading */}
                    <div className="mb-8">

                        <div className="mb-3 inline-flex rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
                            Employee Portal
                        </div>

                        <h2 className="text-2xl font-bold text-[#173B65]">
                            Welcome Back
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            Sign in using your account credentials to access the attendance system.
                        </p>

                    </div>

                    {/* Login Form */}
                    <form onSubmit={handleLogin} className="space-y-5">

                        {/* Username */}
                        <div>

                            <label
                                htmlFor="username"
                                className="mb-2 block text-sm font-semibold text-gray-700"
                            >
                                Username
                            </label>

                            <input
                                id="username"
                                type="text"
                                value={username}
                                onChange={(e) => {
                                    setUsername(e.target.value);
                                    setError("");
                                }}
                                placeholder="Enter your username"
                                autoComplete="username"
                                className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                                required
                            />

                        </div>

                        {/* Password */}
                        <div>

                            <div className="mb-2 flex items-center justify-between">

                                <label
                                    htmlFor="password"
                                    className="text-sm font-semibold text-gray-700"
                                >
                                    Password
                                </label>

                            </div>

                            <div className="relative">

                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value);
                                        setError("");
                                    }}
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3.5 pr-20 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-blue-600 hover:text-blue-800"
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>

                            </div>

                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3">

                                <span className="text-red-600">!</span>

                                <p className="text-sm text-red-700">
                                    {error}
                                </p>

                            </div>
                        )}

                        {/* Sign In Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#173B65] py-3.5 text-sm font-bold text-white shadow-md shadow-blue-900/10 transition hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Signing in..." : "Sign In"}

                            {!loading && <span>→</span>}
                        </button>

                    </form>

                    {/* Divider */}
                    <div className="my-7 border-t border-gray-100" />

                    {/* Back to Home */}
                    <Link
                        href="/"
                        className="flex items-center justify-center gap-2 text-sm font-medium text-gray-500 transition hover:text-blue-700"
                    >
                        <span>←</span>
                        Back to Home
                    </Link>

                </div>

                {/* Footer */}
                <p className="mt-8 text-center text-xs text-gray-400">
                    ©2026 - C and J. All rights reserved.
                </p>

                <p className="mt-2 text-center text-xs text-gray-400">
                    Authorized employees only.
                </p>

            </div>

        </main>
    );
}
