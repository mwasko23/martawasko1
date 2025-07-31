import { NextRequest, NextResponse } from 'next/server';
import { emailService } from '@/lib/email-service';
import { z } from 'zod';

// Validation schema
const subscribeSchema = z.object({
  email: z.string().email('Invalid email address'),
  source: z.string().optional(),
  subscriberType: z.enum(['general', 'beta-tester', 'inner-circle']).optional(),
  tags: z.array(z.string()).optional(),
  metadata: z.record(z.any()).optional(),
});

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();

    // Validate input
    const validationResult = subscribeSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: validationResult.error.errors[0].message },
        { status: 400 }
      );
    }

    const { email, ...options } = validationResult.data;

    // Subscribe the user
    const result = await emailService.subscribe(email, options);

    if (!result.success) {
      return NextResponse.json(
        { error: result.message || 'Failed to subscribe' },
        { status: 400 }
      );
    }

    // Return success response
    return NextResponse.json({
      success: true,
      message: result.message,
      confirmationRequired: true, // If using double opt-in
    });
  } catch (error) {
    console.error('Subscribe API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}