# AI Tool Forge SaaS

## Database (Supabase)
1. Create a project at supabase.com
2. Run the SQL in `supabase/schema.sql`
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to env

## Clerk Pro Status
Stripe webhook sets `publicMetadata.isPro = true` on successful checkout.
The generate route and dashboard read this flag.

## Dashboard
`/dashboard` shows plan, usage, and recent generations.

## Environment Variables
See `.env.example`
