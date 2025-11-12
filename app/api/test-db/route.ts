import { NextResponse } from 'next/server';
import sql from '@/lib/db'; // Using path alias for robustness

export async function GET() {
  try {
    // A simple query to test the connection
    const result = await sql`SELECT NOW()`;
    console.log("Database connection successful:", result);
    return NextResponse.json({ message: 'Database connection successful!', time: result[0].now }, { status: 200 });
  } catch (error) {
    console.error("Database connection failed:", error);
    // Ensure the error message is also returned in the JSON response for easier debugging
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ message: 'Database connection failed.', error: errorMessage }, { status: 500 });
  }
}
