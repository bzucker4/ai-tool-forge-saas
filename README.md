# AI Tool Forge SaaS

## Email Receipts (Resend)
1. Create an account at resend.com
2. Add `RESEND_API_KEY`
3. Update the `from` address in `lib/email.ts` to a verified domain

Emails sent:
- Generation receipt
- Pro welcome

## Analytics
Events are stored in the `events` table:
- generation
- limit_reached
- upgraded_to_pro

## Empty States
Dashboard shows a clear empty state with a CTA when there are no generations.

## Setup
See previous sections for Clerk, Supabase, Stripe.
Run the updated `supabase/schema.sql`.
