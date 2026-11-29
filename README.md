# NF Restro Lite

Lightweight restaurant management SaaS for small restaurants, cafes and fast-food outlets.

## Included in the Lite product
- Sales and billing
- Table management
- Browse-only digital QR menu with downloadable restaurant/table QR codes
- Inventory management
- Expense tracking
- Reports and analytics

QR ordering, customer checkout, payroll, CRM, reservations and delivery marketplace integrations are outside the Lite scope.

## Technology
- Next.js App Router, React and TypeScript
- Tailwind CSS
- Supabase Auth and PostgreSQL
- PostgreSQL Row Level Security for tenant data isolation

## Start locally
1. Install Node.js 20 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Create a Supabase project and set the project URL and anon key.
5. Run the SQL migration at `supabase/migrations/0001_initial_schema.sql` in the Supabase SQL Editor.
6. Run `npm run dev` and open http://localhost:3000.

See [architecture and setup notes](docs/ARCHITECTURE.md).

## Current status
The `nf-restro-foundation` branch contains the Next.js foundation, a responsive dashboard preview with sample data, and the initial multi-tenant PostgreSQL schema with RLS policies. Authentication and live module workflows are the next development steps. The dashboard's sample figures are not connected to a live database.
