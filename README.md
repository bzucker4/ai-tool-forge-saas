# AI Tool Forge SaaS

## Clerk Auth
1. Create a Clerk application at https://clerk.com
2. Add the publishable and secret keys to `.env.local` and Vercel
3. Sign-up / sign-in buttons are in the header
4. `/api/generate` is protected — users must be signed in

## Free tier
3 generations per signed-in user (in-memory for now).

## Environment Variables
- OPENAI_API_KEY
- NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
- CLERK_SECRET_KEY
- STRIPE_SECRET_KEY
- STRIPE_WEBHOOK_SECRET
- STRIPE_PRICE_ID
- NEXT_PUBLIC_APP_URL
