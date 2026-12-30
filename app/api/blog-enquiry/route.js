import { NextResponse } from 'next/server';
import process from 'node:process';
import { sendContactEmail } from '../../../server/emailService';

const apiBaseUrl = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api').replace(/\/+$/, '');

export async function POST(req) {
  try {
    const body = await req.json();
    const name = String(body?.name || '').trim();
    const rawPhone = String(body?.phone || '').trim();
    const digits = rawPhone.replace(/\D/g, '');
    const normalizedPhone = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
    const message = String(body?.message || '').trim();
    const blogTitle = String(body?.blogTitle || '').trim();
    const blogSlug = String(body?.blogSlug || '').trim();

    if (!name || name.length < 2) {
      return NextResponse.json(
        { success: false, message: 'Please enter your full name.' },
        { status: 400 }
      );
    }

    if (!/^\d{10}$/.test(normalizedPhone)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid 10-digit mobile number.' },
        { status: 400 }
      );
    }

    const subject = blogTitle ? `Blog Enquiry: ${blogTitle}` : 'Blog Enquiry';
    const finalMessage =
      message ||
      `Requested callback from blog article${blogTitle ? `: ${blogTitle}` : ''}.`;

    let savedToDb = false;
    let dbError = null;

    try {
      const response = await fetch(`${apiBaseUrl}/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone: normalizedPhone,
          subject,
          message: finalMessage,
          source: 'blog',
        }),
        signal: AbortSignal.timeout(8000),
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok && data?.success !== false) {
        savedToDb = true;
      } else {
        dbError = data?.message || `Backend returned ${response.status}`;
      }
    } catch (error) {
      dbError = error?.message || 'Backend enquiry request failed';
    }

    let emailed = false;
    try {
      await sendContactEmail({
        name,
        email: 'blog-enquiry@shivavishwakarma.tech',
        message: [
          'Source: Blog Enquiry Form',
          `Mobile: +91 ${normalizedPhone}`,
          blogTitle ? `Article: ${blogTitle}` : '',
          blogSlug ? `URL: https://www.shivavishwakarma.tech/blogs/${blogSlug}` : '',
          '',
          `Message:\n${finalMessage}`,
        ]
          .filter(Boolean)
          .join('\n'),
      });
      emailed = true;
    } catch (emailErr) {
      console.warn('Blog enquiry email notification failed:', emailErr?.message || emailErr);
    }

    if (!savedToDb && !emailed) {
      return NextResponse.json(
        { success: false, message: dbError || 'Unable to submit enquiry right now. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you! Your enquiry has been received. Shiva will connect with you shortly.',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Blog enquiry API error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to process your enquiry. Please try again.' },
      { status: 500 }
    );
  }
}
