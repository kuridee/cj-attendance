
"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";

interface AttendanceRecord {
    id: number;
    employee: string;
    date: string;
    status: string;
}

export default function Home() {
    const router = useRouter();

    const [employee, setEmployee] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
    const [fetching, setFetching] = useState(true);

    // Load attendance records from JSON
    const loadAttendance = useCallback(async () => {
        try {
            const response = await fetch("/api/attendance", {
                method: "GET",
                cache: "no-store"
            });

            const result = await response.json();

            if (response.ok) {
                setAttendanceRecords(result.records || []);
            }

        } catch (error) {
            console.error("Unable to load attendance:", error);
        } finally {
            setFetching(false);
        }
    }, []);

    // Load records when page opens
    useEffect(() => {
        loadAttendance();
    }, [loadAttendance]);

    const handleLogout = () => {
        router.push("/login");
    };

    const handleAttendance = async () => {
        if (!employee) {
            setMessage("Please select an employee.");
            return;
        }

        if (!navigator.geolocation) {
            setMessage("Your browser does not support GPS location.");
            return;
        }

        setLoading(true);
        setMessage("Checking your location...");

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const response = await fetch("/api/attendance", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            employee,
                            latitude: position.coords.latitude,
                            longitude: position.coords.longitude
                        })
                    });

                    const result = await response.json();

                    if (!response.ok) {
                        setMessage(result.message);
                        return;
                    }

                    setMessage("Attendance recorded successfully!");
                    setEmployee("");

                    // Refresh attendance tables
                    await loadAttendance();

                } catch (error) {
                    setMessage("Unable to record attendance.");
                } finally {
                    setLoading(false);
                }
            },
            (error) => {
                console.error("GPS Error:", error);

                setMessage(
                    "Location access is required to record attendance."
                );

                setLoading(false);
            },
            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 0
            }
        );
    };

    // Format Philippine date
    const formatDate = (date: string) => {
        return new Intl.DateTimeFormat("en-PH", {
            timeZone: "Asia/Manila",
            year: "numeric",
            month: "long",
            day: "numeric"
        }).format(new Date(date));
    };

    // Format Philippine time
    const formatTime = (date: string) => {
        return new Intl.DateTimeFormat("en-PH", {
            timeZone: "Asia/Manila",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true
        }).format(new Date(date));
    };

    // Reusable attendance table
    const renderAttendanceTable = (employeeName: string) => {
        const records = attendanceRecords.filter(
            (record) => record.employee === employeeName
        );

        return (
            <section className="overflow-hidden rounded-xl bg-white shadow-md">

                <div className="border-b border-gray-200 p-5">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold text-gray-800">
                            {employeeName} Attendance Records
                        </h3>

                        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
                            {records.length} Records
                        </span>
                    </div>
                </div>

                <div className="overflow-x-auto">

                    <table className="w-full text-left text-sm">

                        <thead className="bg-gray-50 text-gray-600">
                            <tr>
                                <th className="px-5 py-3 font-semibold">
                                    #
                                </th>

                                <th className="px-5 py-3 font-semibold">
                                    Date
                                </th>

                                <th className="px-5 py-3 font-semibold">
                                    Time
                                </th>

                                <th className="px-5 py-3 font-semibold">
                                    Status
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">

                            {fetching ? (
                                <tr>
                                    <td
                                        colSpan={4}
                                        className="px-5 py-8 text-center text-gray-500"
                                    >
                                        Loading attendance records...
                                    </td>
                                </tr>
                            ) : records.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={4}
                                        className="px-5 py-8 text-center text-gray-400"
                                    >
                                        No attendance records found.
                                    </td>
                                </tr>
                            ) : (
                                records.map((record, index) => (
                                    <tr
                                        key={record.id}
                                        className="transition hover:bg-gray-50"
                                    >
                                        <td className="px-5 py-4 text-gray-500">
                                            {index + 1}
                                        </td>

                                        <td className="whitespace-nowrap px-5 py-4 font-medium text-gray-800">
                                            {formatDate(record.date)}
                                        </td>

                                        <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                                            {formatTime(record.date)}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                                                {record.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}

                        </tbody>

                    </table>

                </div>

            </section>
        );
    };

    return (
        <main className="min-h-screen bg-gray-100">

            {/* Header */}
            <header className="flex items-center justify-between bg-white p-6 shadow-sm">

                <h1 className="text-xl font-bold text-gray-800">
                    Employee Attendance
                </h1>

                <button
                    onClick={handleLogout}
                    className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                >
                    Logout
                </button>

            </header>

            {/* Attendance Form */}
            <section className="flex justify-center px-4 py-12">

                <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">

                    <h2 className="mb-2 text-2xl font-bold text-gray-800">
                        Employee Login
                    </h2>

                    <p className="mb-6 text-sm text-gray-500">
                        Select your name to record your attendance.
                    </p>

                    {/* Employee Dropdown */}
                    <div className="mb-5">

                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Employee
                        </label>

                        <select
                            value={employee}
                            onChange={(e) => {
                                setEmployee(e.target.value);
                                setMessage("");
                            }}
                            className={`w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${
                                employee === ""
                                    ? "text-gray-400"
                                    : "font-medium text-gray-800"
                            }`}
                        >
                            <option value="" disabled>
                                Please select an employee
                            </option>

                            <option value="Bebet">Bebet</option>
                            <option value="Raping">Raping</option>

                        </select>

                    </div>

                    {/* Message */}
                    {message && (
                        <p className="mb-4 rounded-lg bg-gray-100 p-3 text-sm text-gray-700">
                            {message}
                        </p>
                    )}

                    {/* Login Button */}
                    <button
                        onClick={handleAttendance}
                        disabled={loading}
                        className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading ? "Recording..." : "Login"}
                    </button>

                </div>

            </section>

            {/* Attendance Records */}
            <section className="mx-auto max-w-6xl space-y-8 px-4 pb-12">

                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-800">
                        Attendance History
                    </h2>

                    <button
                        onClick={loadAttendance}
                        disabled={fetching}
                        className="rounded-lg bg-gray-800 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-50"
                    >
                        {fetching ? "Loading..." : "Refresh"}
                    </button>
                </div>

                {/* Bebet Table */}
                {renderAttendanceTable("Bebet")}

                {/* Raping Table */}
                {renderAttendanceTable("Raping")}

            </section>

        </main>
    );
}
