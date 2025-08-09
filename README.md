# mirayi-team-ticketing

This is a ready-to-deploy **Next.js** ticket system that connects to Supabase.

## Quick start (deploying to Vercel)
1. Create a Supabase project and run the SQL in `supabase/schema.sql`.
2. Get your **Project URL** and **Anon/Public key** from Supabase (Settings → API).
3. Deploy to Vercel:
   - Create a new Vercel project and link this repo (or drag-and-drop zip).
   - Set the following Environment Variables in Vercel:
     - NEXT_PUBLIC_SUPABASE_URL = <your supabase url>
     - NEXT_PUBLIC_SUPABASE_ANON_KEY = <your supabase anon key>
     - ADMIN_PASSWORD = <your admin password>
4. Deploy and open the live URL.

## Local development
1. `npm install`
2. set env in `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   ADMIN_PASSWORD=your_admin_password
   ```
3. `npm run dev`