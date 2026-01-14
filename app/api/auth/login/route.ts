import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/lib/db';
import bcrypt from 'bcryptjs';

// POST /api/auth/login
// Body: { email: string, password: string }
export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Email and password are required.' },
        { status: 400 },
      );
    }

    // Fetch user by email (no username column in users table)
    const [rows] = await pool.execute(
      'SELECT id, email, password_hash, role, department, is_active FROM users WHERE email = ? AND is_active = 1',
      [email],
    );

    const users = rows as any[];

    if (!users.length) {
      return NextResponse.json(
        { success: false, error: 'Invalid credentials.' },
        { status: 401 },
      );
    }

    const user = users[0];

    // Compare password using bcrypt
    const match = await bcrypt.compare(password, user.password_hash);

    if (!match) {
      return NextResponse.json(
        { success: false, error: 'Invalid credentials.' },
        { status: 401 },
      );
    }

    // In a real app, you would create a JWT or session here.
    // For now, just return basic user info (without password_hash).
    const { password_hash, ...safeUser } = user;

    return NextResponse.json({
      success: true,
      user: safeUser,
      message: 'Login successful.',
    });
  } catch (error: any) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error.' },
      { status: 500 },
    );
  }
}

