# AI Tool Forge SaaS

## Features Added
- Free tier: 3 generations (IP-based for now)
- Stripe Checkout for $19/mo Pro
- Improved landing page with hero, features, pricing
- Auth stubs ready for Clerk/NextAuth/Supabase

## Setup
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill keys
3. Create a Stripe Price ($19/mo) and add the Price ID
4. `npm run dev`

## Environment Variables (Vercel)
- OPENAI_API_KEY
- STRIPE_SECRET_KEY
- STRIPE_WEBHOOK_SECRET
- STRIPE_PRICE_ID
- NEXT_PUBLIC_APP_URL

## Next
- Replace IP limit with real user auth
- Store usage + subscription status in a database
- Add saved projects for Pro users
