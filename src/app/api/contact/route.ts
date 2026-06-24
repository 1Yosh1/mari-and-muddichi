import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required contact form fields (name, email, message).' },
        { status: 400 }
      );
    }

    // Mocking email sending or storage
    console.log('Received contact message:', { name, email, message });

    return NextResponse.json(
      { message: 'Message successfully sent.' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing contact form:', error);
    return NextResponse.json(
      { error: 'Internal server error.' },
      { status: 500 }
    );
  }
}
