# Email System Status

## Current Implementation

### Two Subscribe Endpoints:
1. **`/api/subscribe`** (OLD - needs update)
   - Uses direct Supabase RPC call to `upsert_subscriber`
   - Doesn't support multiple subscriber types per email
   - Still using the old database constraint

2. **`/api/email/subscribe`** (NEW - correct)
   - Uses the updated `emailService.subscribe()` method
   - Supports multiple subscriber types per email
   - Properly checks for email+subscriber_type combination

## Components Using Email Subscription:
- EmailCapture.tsx → uses `/api/subscribe` (needs update)
- EmailCaptureModal.tsx → uses `/api/subscribe` (needs update)
- EmailCaptureSpecial.tsx → uses `/api/subscribe` (needs update)
- EmailSubscribeForm.tsx → uses `/api/subscribe` (needs update)

## Required Actions:
1. **Update all components** to use `/api/email/subscribe` instead of `/api/subscribe`
2. **Run the database migration** in Supabase
3. **Update or remove** the old `/api/subscribe` endpoint

## Testing:
- Use `diagnose-subscriptions.js` to test the `/api/email/subscribe` endpoint
- The test should work correctly once the database migration is applied