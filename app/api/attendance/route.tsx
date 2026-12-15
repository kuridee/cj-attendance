import { NextRequest, NextResponse } from "next/server";
import { Redis } from "@upstash/redis";

// Use a dedicated key prefix so it doesn't collide with your other project
const ATTENDANCE_KEY = "attendance:records";

function getRedisClient(): Redis {
    const url =
        process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
    const token =
        process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

    if (!url || !token) {
        throw new Error(
            "Missing Upstash Redis REST URL or Token in environment variables."
        );
    }

    return new Redis({ url, token });
}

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

interface AttendanceRecord {
    id: number;
    employee: string;
    date: string;
    ipAddress: string;
    location: {
        latitude: number;
        longitude: number;
    };
    distanceFromBalasan: number;
    status: string;
}

// Get current date in Philippine time (YYYY-MM-DD)
function getPhilippineDate(date: Date) {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: TIMEZONE,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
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

    const toRadians = (degrees: number) => degrees * (Math.PI / 180);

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
        const redis = getRedisClient();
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
                    distance: Math.round(distance),
                },
                { status: 403 }
            );
        }

        // Fetch existing records from Upstash Redis
        const records = (await redis.get<AttendanceRecord[]>(ATTENDANCE_KEY)) ?? [];

        // Get current Philippine date
        const now = new Date();
        const today = getPhilippineDate(now);

        // Check if employee already logged in today
        const alreadyLoggedIn = records.some(
            (record) =>
                record.employee === employee &&
                getPhilippineDate(new Date(record.date)) === today
        );

        // Prevent duplicate attendance
        if (alreadyLoggedIn) {
            return NextResponse.json(
                {
                    message: `${employee}, you have already recorded your attendance today. Only one login per day is allowed.`,
                    alreadyLoggedIn: true,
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
        const attendanceRecord: AttendanceRecord = {
            id: Date.now(),
            employee,
            date: now.toISOString(),
            ipAddress,
            location: {
                latitude,
                longitude,
            },
            distanceFromBalasan: Math.round(distance),
            status: "Present",
        };

        // Save updated records to Upstash Redis
        records.push(attendanceRecord);
        await redis.set(ATTENDANCE_KEY, records);

        return NextResponse.json({
            message: "Attendance recorded successfully!",
            record: attendanceRecord,
        });
    } catch (error) {
        console.error("Attendance Error:", error);

        return NextResponse.json(
            {
                message: "Failed to save attendance.",
                detail: error instanceof Error ? error.message : String(error),
            },
            { status: 500 }
        );
    }
}

export async function GET() {
    try {
        const redis = getRedisClient();
        const records = (await redis.get<AttendanceRecord[]>(ATTENDANCE_KEY)) ?? [];

        const sortedRecords = [...records].sort(
            (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );

        return NextResponse.json({
            records: sortedRecords,
        });
    } catch (error) {
        console.error("Fetch Attendance Error:", error);

        return NextResponse.json(
            {
                message: "Failed to load attendance records.",
                detail: error instanceof Error ? error.message : String(error),
            },
            { status: 500 }
        );
    }
}