-- NF Restro Lite: initial multi-tenant schema
-- Apply this migration to a Supabase PostgreSQL project.

create extension if not exists pgcrypto;

create table public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.restaurants (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  phone text,
  address text,
  gst_number text,
  currency_code text not null default 'INR',
  public_menu_enabled boolean not null default true,
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.restaurant_members (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'cashier' check (role in ('owner','manager','cashier')),
  created_at timestamptz not null default now(),
  unique (restaurant_id, user_id)
);

create table public.restaurant_tables (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  table_number text not null,
  capacity integer not null default 2 check (capacity > 0),
  status text not null default 'available' check (status in ('available','occupied','reserved','inactive')),
  created_at timestamptz not null default now(),
  unique (restaurant_id, table_number)
);

create table public.menu_categories (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  name text not null,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (restaurant_id, name)
);

create table public.menu_items (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  category_id uuid references public.menu_categories(id) on delete set null,
  name text not null,
  description text,
  price numeric(12,2) not null check (price >= 0),
  image_url text,
  food_type text not null default 'other' check (food_type in ('veg','non_veg','egg','other')),
  is_available boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.sales (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  invoice_number text not null,
  sale_type text not null default 'takeaway' check (sale_type in ('dine_in','takeaway')),
  table_id uuid references public.restaurant_tables(id) on delete set null,
  subtotal numeric(12,2) not null default 0 check (subtotal >= 0),
  discount_amount numeric(12,2) not null default 0 check (discount_amount >= 0),
  tax_amount numeric(12,2) not null default 0 check (tax_amount >= 0),
  total_amount numeric(12,2) not null default 0 check (total_amount >= 0),
  payment_method text not null default 'cash' check (payment_method in ('cash','upi','card','other')),
  payment_status text not null default 'paid' check (payment_status in ('paid','pending','refunded')),
  notes text,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  unique (restaurant_id, invoice_number)
);

create table public.sale_items (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  sale_id uuid not null references public.sales(id) on delete cascade,
  menu_item_id uuid references public.menu_items(id) on delete set null,
  item_name text not null,
  unit_price numeric(12,2) not null check (unit_price >= 0),
  quantity numeric(12,3) not null check (quantity > 0),
  line_total numeric(12,2) not null check (line_total >= 0),
  created_at timestamptz not null default now()
);

create table public.inventory_items (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  name text not null,
  unit text not null default 'pcs',
  current_stock numeric(12,3) not null default 0,
  low_stock_threshold numeric(12,3) not null default 0,
  cost_per_unit numeric(12,2) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (restaurant_id, name)
);

create table public.stock_movements (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  inventory_item_id uuid not null references public.inventory_items(id) on delete cascade,
  movement_type text not null check (movement_type in ('purchase','adjustment_in','adjustment_out','waste')),
  quantity numeric(12,3) not null check (quantity > 0),
  note text,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table public.expenses (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  category text not null,
  amount numeric(12,2) not null check (amount > 0),
  description text,
  spent_at date not null default current_date,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create index sales_restaurant_created_idx on public.sales (restaurant_id, created_at desc);
create index expenses_restaurant_spent_idx on public.expenses (restaurant_id, spent_at desc);
create index menu_items_restaurant_category_idx on public.menu_items (restaurant_id, category_id);
create index stock_movements_item_created_idx on public.stock_movements (inventory_item_id, created_at desc);

-- Membership helper avoids repeating authorization joins in every RLS policy.
create or replace function public.is_restaurant_member(target_restaurant_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.restaurant_members rm
    where rm.restaurant_id = target_restaurant_id
      and rm.user_id = (select auth.uid())
  );
$$;

-- Automatically make the creator an owner when a restaurant is created.
create or replace function public.is_public_menu_enabled(target_restaurant_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.restaurants r
    where r.id = target_restaurant_id
      and r.public_menu_enabled = true
  );
$$;

create or replace function public.is_restaurant_owner(target_restaurant_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.restaurant_members rm
    where rm.restaurant_id = target_restaurant_id
      and rm.user_id = (select auth.uid())
      and rm.role = 'owner'
  );
$$;

create or replace function public.add_restaurant_creator_as_owner()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.restaurant_members (restaurant_id, user_id, role)
  values (new.id, new.created_by, 'owner');
  return new;
end;
$$;

create trigger restaurant_creator_owner
after insert on public.restaurants
for each row execute function public.add_restaurant_creator_as_owner();

alter table public.profiles enable row level security;
alter table public.restaurants enable row level security;
alter table public.restaurant_members enable row level security;
alter table public.restaurant_tables enable row level security;
alter table public.menu_categories enable row level security;
alter table public.menu_items enable row level security;
alter table public.sales enable row level security;
alter table public.sale_items enable row level security;
alter table public.inventory_items enable row level security;
alter table public.stock_movements enable row level security;
alter table public.expenses enable row level security;

create policy "Users can view own profile" on public.profiles
for select to authenticated using (user_id = (select auth.uid()));
create policy "Users can insert own profile" on public.profiles
for insert to authenticated with check (user_id = (select auth.uid()));
create policy "Users can update own profile" on public.profiles
for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create policy "Members can view restaurants" on public.restaurants
for select to authenticated using (public.is_restaurant_member(id));
create policy "Authenticated users can create restaurants" on public.restaurants
for insert to authenticated with check (created_by = (select auth.uid()));
create policy "Owners can update restaurants" on public.restaurants
for update to authenticated using (
  exists (select 1 from public.restaurant_members rm where rm.restaurant_id = id and rm.user_id = (select auth.uid()) and rm.role = 'owner')
) with check (
  exists (select 1 from public.restaurant_members rm where rm.restaurant_id = id and rm.user_id = (select auth.uid()) and rm.role = 'owner')
);

create policy "Members can view memberships" on public.restaurant_members
for select to authenticated using (public.is_restaurant_member(restaurant_id));
create policy "Owners can manage memberships" on public.restaurant_members
for all to authenticated using (public.is_restaurant_owner(restaurant_id))
with check (public.is_restaurant_owner(restaurant_id));

-- Restaurant members manage operational records. Public users may only read an enabled menu.
create policy "Members manage tables" on public.restaurant_tables
for all to authenticated using (public.is_restaurant_member(restaurant_id)) with check (public.is_restaurant_member(restaurant_id));
create policy "Public can read enabled menu categories" on public.menu_categories
for select to anon, authenticated using (
  is_active and public.is_public_menu_enabled(restaurant_id)
);
create policy "Members manage menu categories" on public.menu_categories
for all to authenticated using (public.is_restaurant_member(restaurant_id)) with check (public.is_restaurant_member(restaurant_id));
create policy "Public can read available menu items" on public.menu_items
for select to anon, authenticated using (
  is_available and public.is_public_menu_enabled(restaurant_id)
);
create policy "Members manage menu items" on public.menu_items
for all to authenticated using (public.is_restaurant_member(restaurant_id)) with check (public.is_restaurant_member(restaurant_id));

create policy "Members manage sales" on public.sales
for all to authenticated using (public.is_restaurant_member(restaurant_id)) with check (public.is_restaurant_member(restaurant_id));
create policy "Members manage sale items" on public.sale_items
for all to authenticated using (public.is_restaurant_member(restaurant_id)) with check (public.is_restaurant_member(restaurant_id));
create policy "Members manage inventory" on public.inventory_items
for all to authenticated using (public.is_restaurant_member(restaurant_id)) with check (public.is_restaurant_member(restaurant_id));
create policy "Members manage stock movements" on public.stock_movements
for all to authenticated using (public.is_restaurant_member(restaurant_id)) with check (public.is_restaurant_member(restaurant_id));
create policy "Members manage expenses" on public.expenses
for all to authenticated using (public.is_restaurant_member(restaurant_id)) with check (public.is_restaurant_member(restaurant_id));
