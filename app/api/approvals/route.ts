import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/lib/db';

// GET - Read all approvals
export async function GET(request: NextRequest) {
  try {
    const [rows] = await pool.execute(
      'SELECT * FROM approvals WHERE status != "Archived" ORDER BY created_at DESC'
    );
    return NextResponse.json({ success: true, data: rows });
  } catch (error: any) {
    console.error('Error fetching approvals:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// POST - Create new approval
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { request_type, requester_name, amount, description } = body;

    const [result]: any = await pool.execute(
      'INSERT INTO approvals (request_type, requester_name, amount, description, status) VALUES (?, ?, ?, ?, "Pending")',
      [request_type, requester_name, amount || null, description || null]
    );

    return NextResponse.json({
      success: true,
      data: { id: result.insertId },
      message: 'Approval request created successfully',
    });
  } catch (error: any) {
    console.error('Error creating approval:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
