import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    // Validate basics
    if (!data.name || !data.email || !data.date || !data.time || !data.guests) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // In a real application, you would save this to a database and send a confirmation email.
    console.log("Reservation received:", data);

    return NextResponse.json({ success: true, message: 'Reservation confirmed' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
