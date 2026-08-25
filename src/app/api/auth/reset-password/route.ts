import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

// In-memory OTP storage for demo & verification
const OTP_STORE = new Map<string, { otp: string; expires: number }>();

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, username, email, otp, newPassword } = body;

    if (action === 'request-otp') {
      const user = db.getUserByUsername(username);
      if (!user) {
        return NextResponse.json({ error: 'No account found with this Registration ID / Username' }, { status: 404 });
      }

      if (user.email && email && user.email.toLowerCase() !== email.toLowerCase()) {
        return NextResponse.json({ error: 'Registered email does not match our records' }, { status: 400 });
      }

      // Generate 4-digit OTP
      const generatedOtp = String(Math.floor(1000 + Math.random() * 9000));
      OTP_STORE.set(username.toLowerCase(), {
        otp: generatedOtp,
        expires: Date.now() + 15 * 60 * 1000, // 15 minutes
      });

      return NextResponse.json({
        success: true,
        message: `OTP generated successfully. (Demo OTP: ${generatedOtp})`,
        demoOtp: generatedOtp,
      });
    }

    if (action === 'verify-and-reset') {
      const stored = OTP_STORE.get(username.toLowerCase());
      if (!stored || stored.expires < Date.now()) {
        return NextResponse.json({ error: 'OTP has expired. Please request a new one.' }, { status: 400 });
      }

      if (stored.otp !== otp) {
        return NextResponse.json({ error: 'Invalid OTP code. Please check and try again.' }, { status: 400 });
      }

      const user = db.getUserByUsername(username);
      if (!user) {
        return NextResponse.json({ error: 'User account not found' }, { status: 404 });
      }

      user.password = newPassword;
      db.saveUser(user);
      OTP_STORE.delete(username.toLowerCase());

      return NextResponse.json({
        success: true,
        message: 'Password has been reset successfully. You may now log in.',
      });
    }

    return NextResponse.json({ error: 'Invalid action parameter' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
