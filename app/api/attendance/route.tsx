
import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

// Balasan, Iloilo reference coordinates
const ALLOWED_LAT = 11.472;
const ALLOWED_LNG = 123.092;

// Estancia, Iloilo reference coordinates
// const ALLOWED_LAT = 11.455;
// const ALLOWED_LNG = 123.152;

// Allowed attendance radius: 5 kilometers
const ALLOWED_RADIUS = 5000;

// Philippine timezone
const TIMEZONE = "Asia/Manila";

// Get current date in Philippine time (YYYY-MM-DD)
function getPhilippineDate(date: Date) {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: TIMEZONE,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(date);
}

// Calculate distance between two GPS coordinates
function calculateDistance(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
) {
    const earthRadius = 6371000;

    const toRadians = (degrees: number) =>
        degrees * (Math.PI / 180);

    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);

    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(toRadians(lat1)) *
        Math.cos(toRadians(lat2)) *
        Math.sin(dLon / 2) ** 2;

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return earthRadius * c;
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        const { employee, latitude, longitude } = body;

        // Validate employee
        if (!["Bebet", "Raping"].includes(employee)) {
            return NextResponse.json(
                { message: "Invalid employee." },
                { status: 400 }
            );
        }

        // Validate GPS coordinates
        if (
            typeof latitude !== "number" ||
            typeof longitude !== "number" ||
            !Number.isFinite(latitude) ||
            !Number.isFinite(longitude) ||
            latitude < -90 ||
            latitude > 90 ||
            longitude < -180 ||
            longitude > 180
        ) {
            return NextResponse.json(
                { message: "Valid GPS location is required." },
                { status: 400 }
            );
        }

        // Calculate distance from Balasan
        const distance = calculateDistance(
            ALLOWED_LAT,
            ALLOWED_LNG,
            latitude,
            longitude
        );

        // Block attendance outside the allowed area
        if (distance > ALLOWED_RADIUS) {
            return NextResponse.json(
                {
                    message: "Attendance denied. You are outside the allowed location.",
                    distance: Math.round(distance)
                },
                { status: 403 }
            );
        }

        // Attendance JSON file
        const filePath = path.join(
            process.cwd(),
            "app",
            "data",
            "attendance.json"
        );

        const fileContent = await fs.readFile(filePath, "utf-8");
        const records = JSON.parse(fileContent);

        // Get current Philippine date
        const now = new Date();
        const today = getPhilippineDate(now);

        // Check if employee already logged in today
        const alreadyLoggedIn = records.some((record: {
            employee: string;
            date: string;
        }) => {
            return (
                record.employee === employee &&
                getPhilippineDate(new Date(record.date)) === today
            );
        });

        // Prevent duplicate attendance
        if (alreadyLoggedIn) {
            return NextResponse.json(
                {
                    message: `${employee}, you have already recorded your attendance today. Only one login per day is allowed.`,
                    alreadyLoggedIn: true
                },
                { status: 409 }
            );
        }

        // Get IP address
        const forwardedFor = request.headers.get("x-forwarded-for");

        const ipAddress =
            forwardedFor?.split(",")[0]?.trim() ||
            request.headers.get("x-real-ip") ||
            "Unknown";

        // Create attendance record
        const attendanceRecord = {
            id: Date.now(),
            employee,
            date: now.toISOString(),
            ipAddress,
            location: {
                latitude,
                longitude
            },
            distanceFromBalasan: Math.round(distance),
            status: "Present"
        };

        // Save attendance
        records.push(attendanceRecord);

        await fs.writeFile(
            filePath,
            JSON.stringify(records, null, 2),
            "utf-8"
        );

        return NextResponse.json({
            message: "Attendance recorded successfully!",
            record: attendanceRecord
        });

    } catch (error) {
        console.error("Attendance Error:", error);

        return NextResponse.json(
            { message: "Failed to save attendance." },
            { status: 500 }
        );
    }
}

export async function GET() {
    try {
        const filePath = path.join(
            process.cwd(),
            "app",
            "data",
            "attendance.json"
        );

        const fileContent = await fs.readFile(filePath, "utf-8");
        const records = JSON.parse(fileContent);

        return NextResponse.json({
            records: records.sort(
                (a: { date: string }, b: { date: string }) =>
                    new Date(b.date).getTime() -
                    new Date(a.date).getTime()
            )
        });

    } catch (error) {
        console.error("Fetch Attendance Error:", error);

        return NextResponse.json(
            { message: "Failed to load attendance records." },
            { status: 500 }
        );
    }
}
