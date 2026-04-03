import { NextResponse } from 'next/server';

export async function GET() {
  try {
    return NextResponse.json({ message: "Welcome to the QMS Pilot homepage!" });
  } catch (error) {
    console.error("Homepage API error", error);
    return NextResponse.json({ message: "Error fetching homepage data" }, { status: 500 });
  }
}