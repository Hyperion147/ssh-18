import { NextRequest, NextResponse } from 'next/server';
import { sendWelcomeEmail } from '@/app/lib/email';

export async function POST(req: NextRequest) {
  try {
    const { email, name } = await req.json();

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    const result = await sendWelcomeEmail({
      customerEmail: email,
      customerName: name || email.split('@')[0],
    });

    if (result.success) {
      return NextResponse.json({ success: true, message: 'Welcome email sent' });
    } else {
      return NextResponse.json(
        { success: false, error: 'Failed to send welcome email' },
        { status: 500 }
      );
    }
  } catch (error: any) {
    console.error('Welcome email API error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
