import { NextRequest, NextResponse } from 'next/server';
import { emailService } from '@/lib/email-service';

export async function GET(request: NextRequest) {
  try {
    // Get token from query parameters
    const { searchParams } = new URL(request.url);
    const token = searchParams.get('token');

    if (!token) {
      return NextResponse.json(
        { error: 'Confirmation token is required' },
        { status: 400 }
      );
    }

    // Process confirmation
    const result = await emailService.confirmEmail(token);

    if (!result.success) {
      return NextResponse.json(
        { error: result.message || 'Failed to confirm email' },
        { status: 400 }
      );
    }

    // You might want to redirect to a success page instead
    return NextResponse.json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    console.error('Confirm email API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}