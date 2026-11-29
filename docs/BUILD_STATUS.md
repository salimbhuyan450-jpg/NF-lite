# Build status

## Foundation branch: nf-restro-foundation

- [x] Create Next.js App Router project structure
- [x] Add TypeScript, Tailwind and lint configuration
- [x] Add responsive owner dashboard preview
- [x] Add Supabase browser and server client helpers
- [x] Add initial PostgreSQL schema for restaurant tenants and Lite modules
- [x] Add tenant membership helper functions and RLS policies
- [ ] Install dependencies and run a local production build
- [ ] Configure Supabase project credentials
- [ ] Implement sign-in, sign-up and session middleware
- [ ] Connect dashboard to authenticated restaurant data

## Important
The dashboard currently displays sample/demo figures. It is not connected to a database and must not be treated as a live POS. The SQL migration has been committed but has not yet been executed against a Supabase project or tested against live RLS behavior.
