import { NextResponse } from 'next/server';
import { sendContactEmail } from '../../../server/emailService.js';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, message, subject } = body || {};

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: 'All fields (name, email, message) are required.' },
        { status: 400 }
      );
    }

    // 1. Send Email Notification via Gmail SMTP (Protected & Top Priority)
    const result = await sendContactEmail({ name, email, message });

    // 2. Persist Enquiry in MongoDB Atlas for Admin Panel
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
    try {
      let res;
      try {
        res = await fetch(`${API_URL}/enquiries`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            email,
            message,
            subject: subject || 'Portfolio Contact Inquiry',
          }),
        });
      } catch {
        // Fallback to port 5000 if port 5001 fails
        res = await fetch('http://localhost:5000/api/enquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            email,
            message,
            subject: subject || 'Portfolio Contact Inquiry',
          }),
        });
      }
    } catch (saveErr) {
      console.warn('[Enquiry Save Warning] Could not persist to DB:', saveErr.message);
    }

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
