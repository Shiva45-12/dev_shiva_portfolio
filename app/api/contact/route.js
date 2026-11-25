import { NextResponse } from 'next/server';
import { sendContactEmail } from '../../../server/emailService.js';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, message } = body || {};

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: 'All fields (name, email, message) are required.' },
        { status: 400 }
      );
    }

    const result = await sendContactEmail({ name, email, message });
    return NextResponse.json(
      { success: true, message: 'Email sent successfully!', result },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact API Error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Internal server error.' },
      { status: 500 }
    );
  }
}
