// Temporary debug version of app/api/email/subscribe/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { emailService } from '@/lib/email-service'
import { z } from 'zod'

// Validation schema
const subscribeSchema = z.object({
  email: z.string().email('Invalid email address'),
  name: z.string().optional(), // Added to support EmailCaptureSpecial
  source: z.string().optional(),
  subscriberType: z.enum(['general', 'beta-tester', 'inner-circle']).optional(),
  tags: z.array(z.string()).optional(),
  metadata: z.object({}).passthrough().optional(), // Changed to handle any object structure
  sendWelcome: z.boolean().optional(),
})

export async function POST(request: NextRequest) {
  console.log('Subscribe API called');
  
  try {
    // Parse request body
    const rawBody = await request.json()
    console.log('Request body:', rawBody);

    // Create a clean object for validation (avoiding Zod internal properties)
    interface RequestData {
      email?: string;
      name?: string;
      source?: string;
      subscriberType?: string;
      tags?: string[];
      metadata?: Record<string, unknown>;
      sendWelcome?: boolean;
    }
    const requestData: RequestData = {};
    
    // Only add defined properties
    if (rawBody.email !== undefined) requestData.email = rawBody.email;
    if (rawBody.name !== undefined) requestData.name = rawBody.name;
    if (rawBody.source !== undefined) requestData.source = rawBody.source;
    if (rawBody.subscriberType !== undefined) requestData.subscriberType = rawBody.subscriberType;
    if (rawBody.tags !== undefined) requestData.tags = rawBody.tags;
    if (rawBody.metadata !== undefined) requestData.metadata = rawBody.metadata;
    if (rawBody.sendWelcome !== undefined) requestData.sendWelcome = rawBody.sendWelcome;

    // Map legacy subscriber types to new ones
    if (requestData.subscriberType === 'beta-access') {
      requestData.subscriberType = 'beta-tester';
      console.log('Mapped beta-access to beta-tester');
    }

    // Handle source-based subscriber type mapping and tags (like old API)
    if (requestData.source === 'tools-beta-access') {
      // Ensure subscriberType is set correctly (might already be mapped from beta-access)
      if (!requestData.subscriberType || requestData.subscriberType === 'beta-access') {
        requestData.subscriberType = 'beta-tester';
      }
      if (!requestData.tags) {
        requestData.tags = ['beta-tester', 'early-access', 'tools', 'newsletter'];
      }
      if (!requestData.metadata) {
        requestData.metadata = { interest: 'beta-testing' };
      } else {
        requestData.metadata.interest = 'beta-testing';
      }
      console.log('Mapped tools-beta-access:', JSON.stringify(requestData));
    } else if (requestData.source === 'tools-inner-circle') {
      if (!requestData.subscriberType) {
        requestData.subscriberType = 'inner-circle';
      }
      if (!requestData.tags) {
        requestData.tags = ['inner-circle', 'exclusive', 'tools', 'newsletter'];
      }
      if (!requestData.metadata) {
        requestData.metadata = { interest: 'exclusive-content' };
      } else {
        requestData.metadata.interest = 'exclusive-content';
      }
      console.log('Mapped tools-inner-circle:', JSON.stringify(requestData));
    }

    // Validate input
    let validationResult;
    try {
      console.log('About to validate:', JSON.stringify(requestData));
      validationResult = subscribeSchema.safeParse(requestData);
    } catch (parseError) {
      console.error('Parse error:', parseError);
      console.error('Request data that caused error:', JSON.stringify(requestData));
      throw parseError;
    }
    
    if (!validationResult.success) {
      console.error('Validation failed:', validationResult.error);
      const firstError = validationResult.error.errors?.[0]?.message || 'Validation failed';
      return NextResponse.json(
        { error: firstError },
        { status: 400 }
      )
    }

    const { email, name, ...options } = validationResult.data
    
    // If name is provided, add it to metadata
    if (name) {
      if (!options.metadata) options.metadata = {};
      options.metadata.name = name;
    }
    
    console.log('Subscribing:', { email, name, options });

    // Subscribe the user
    let result;
    try {
      result = await emailService.subscribe(email, options)
      console.log('Subscribe result:', result);
    } catch (subscribeError) {
      console.error('Error in emailService.subscribe:', subscribeError);
      throw subscribeError;
    }

    if (!result || !result.success) {
      return NextResponse.json(
        { 
          error: result?.error || result?.message || 'Failed to subscribe',
          message: result?.message,
          details: result
        },
        { status: 400 }
      )
    }

    // Return success response
    return NextResponse.json({
      success: true,
      message: result.message,
      confirmationRequired: true,
      id: result.id,
      otherGroups: result.otherGroups
    })
  } catch (error) {
    console.error('Subscribe API error:', error);
    console.error('Error type:', error?.constructor?.name);
    console.error('Error message:', error instanceof Error ? error.message : String(error));
    console.error('Error stack:', error instanceof Error ? error.stack : undefined);
    
    // Return more detailed error in development
    const isDev = process.env.NODE_ENV === 'development';
    
    return NextResponse.json(
      { 
        error: 'Internal server error',
        message: isDev ? (error instanceof Error ? error.message : String(error)) : 'An error occurred',
        details: isDev ? String(error) : undefined
      },
      { status: 500 }
    )
  }
}