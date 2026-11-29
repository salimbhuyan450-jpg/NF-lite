# NF Restro Lite architecture

## Product boundary
The Lite release contains sales and billing, table management, a browse-only digital QR menu with downloadable QR codes, inventory, expenses, and reports/analytics. QR ordering and customer checkout are explicitly out of scope.

## Application foundation
- Next.js App Router + React + TypeScript
- Tailwind CSS for responsive styling
- Supabase Auth and PostgreSQL for authentication and data
- PostgreSQL Row Level Security (RLS) for tenant isolation
- INR is the initial default currency; restaurant currency is stored per tenant

## Multi-tenant model
A restaurant is a tenant. Users join restaurants through `restaurant_members` with owner, manager, or cashier roles. Every operational table includes `restaurant_id`. RLS policies call `is_restaurant_member` so the server/database enforces access independently of the UI.

The restaurant creator is automatically added as an owner by a database trigger. Public QR menus expose only active categories and available items for restaurants whose `public_menu_enabled` flag is true.

## Local development
1. Install Node.js 20 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Create a Supabase project and set its URL and anon key.
5. Apply `supabase/migrations/0001_initial_schema.sql` in the Supabase SQL Editor.
6. Run `npm run dev`.

## Current implementation status
The first dashboard is a responsive UI preview populated with clearly labelled sample data. Authentication, live Supabase queries, transactional billing, QR downloads, and operational modules are not implemented yet. Do not use the sample dashboard figures for business decisions.
