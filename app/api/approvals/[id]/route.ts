import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/lib/db';

// PUT - Update approval (Approve/Reject)
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await request.json();
    const { status, approved_by, notes } = body;

    if (!status || !['Approved', 'Rejected'].includes(status)) {
      return NextResponse.json(
        { success: false, error: 'Invalid status' },
        { status: 400 }
      );
    }

    await pool.execute(
      'UPDATE approvals SET status = ?, approved_by = ?, approval_date = NOW(), notes = ?, updated_at = NOW() WHERE id = ?',
      [status, approved_by || null, notes || null, id]
    );

    return NextResponse.json({
      success: true,
      message: `Approval ${status.toLowerCase()} successfully`,
    });
  } catch (error: any) {
    console.error('Error updating approval:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// DELETE - Archive approval
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    // Instead of deleting, we'll update status to 'Archived'
    await pool.execute(
      'UPDATE approvals SET status = "Archived", updated_at = NOW() WHERE id = ?',
      [id]
    );

    return NextResponse.json({
      success: true,
      message: 'Approval archived successfully',
    });
  } catch (error: any) {
    console.error('Error archiving approval:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
