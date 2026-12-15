
import Link from "next/link";

export default function Home() {
    return (
        <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#F5F7FA]">

            {/* Navigation */}
            <header className="relative z-10 border-b border-gray-200 bg-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">

                    <Link href="/" className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#173B65] text-xl font-bold text-white">
                            C&J
                        </div>

                        <div>
                            <h1 className="text-lg font-bold tracking-tight text-[#173B65]">
                                C and J
                            </h1>
                            <p className="text-xs tracking-wide text-gray-500">
                                ATTENDANCE MANAGEMENT
                            </p>
                        </div>
                    </Link>

                    <Link
                        href="/login"
                        className="rounded-lg bg-[#173B65] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#24558B]"
                    >
                        Employee Login
                    </Link>

                </div>
            </header>

            {/* Hero Section */}
            <section className="relative flex flex-1 items-center">

                {/* Background Decorations */}
                <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-bl from-blue-100/70 to-transparent" />

                <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />

                <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:px-10">

                    {/* Left Content */}
                    <div className="max-w-xl">

                        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2">
                            <span className="h-2 w-2 rounded-full bg-blue-600" />
                            <span className="text-xs font-semibold uppercase tracking-widest text-[#24558B]">
                                Employee Attendance Portal
                            </span>
                        </div>

                        <h2 className="text-5xl font-bold leading-tight tracking-tight text-[#173B65] sm:text-6xl">
                            Attendance
                            <br />
                            Made <span className="text-blue-600">Simple.</span>
                        </h2>

                        <p className="mt-7 max-w-lg text-lg leading-8 text-gray-500">
                            A convenient and reliable attendance management
                            platform designed to make employee time tracking
                            simple, accurate, and accessible.
                        </p>

                        <div className="mt-10 flex flex-wrap items-center gap-5">

                            <Link
                                href="/login"
                                className="group inline-flex items-center gap-3 rounded-lg bg-[#173B65] px-8 py-4 font-semibold text-white shadow-lg shadow-blue-900/15 transition hover:-translate-y-1 hover:bg-blue-800"
                            >
                                Access Attendance

                                <span className="transition-transform group-hover:translate-x-1">
                                    →
                                </span>
                            </Link>

                            <span className="text-sm text-gray-400">
                                Simple. Secure. Convenient.
                            </span>

                        </div>

                    </div>

                    {/* Right Login Card */}
                    <div className="mx-auto w-full max-w-md">

                        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-xl shadow-gray-200/60 sm:p-10">

                            {/* Icon */}
                            <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-[#24558B]">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="30"
                                    height="30"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.7"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <rect x="3" y="4" width="18" height="17" rx="2" />
                                    <path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
                                </svg>
                            </div>

                            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-600">
                                Welcome
                            </p>

                            <h3 className="text-2xl font-bold text-[#173B65]">
                                Employee Portal
                            </h3>

                            <p className="mt-3 text-sm leading-6 text-gray-500">
                                Access the attendance system to record
                                and monitor your daily attendance.
                            </p>

                            <div className="my-8 border-t border-gray-100" />

                            {/* Features */}
                            <div className="space-y-5">

                                <div className="flex items-center gap-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <span className="text-lg">✓</span>
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-gray-800">
                                            Daily Attendance
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            Record your daily login.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <span className="text-lg">⌖</span>
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-gray-800">
                                            Location Verification
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            Verify your attendance location.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <span className="text-lg">◷</span>
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-gray-800">
                                            Attendance History
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            Maintain your attendance records.
                                        </p>
                                    </div>
                                </div>

                            </div>

                            {/* Login Button */}
                          

                            <p className="mt-5 text-center text-xs text-gray-400">
                                Authorized employees only
                            </p>

                        </div>

                    </div>

                </div>
            </section>

            {/* Footer */}
            <footer className="relative z-10 border-t border-gray-200 bg-white">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-center sm:flex-row lg:px-10">

                    <p className="text-sm font-semibold text-[#173B65]">
                        C and J
                    </p>

                    <p className="text-xs text-gray-400">
                        ©2026 - C and J. All rights reserved.
                    </p>

                    <p className="text-xs text-gray-400">
                        Attendance Management System
                    </p>

                </div>
            </footer>

        </main>
    );
}
