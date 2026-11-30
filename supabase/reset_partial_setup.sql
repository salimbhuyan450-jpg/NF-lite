-- NF Restro Lite: clean up a partially applied initial schema.
-- WARNING: This deletes NF Restro application tables and their data.
-- Use ONLY for a fresh project before entering real restaurant data.

drop table if exists
  public.expenses,
  public.stock_movements,
  public.inventory_items,
  public.sale_items,
  public.sales,
  public.menu_items,
  public.menu_categories,
  public.restaurant_tables,
  public.restaurant_members,
  public.restaurants,
  public.profiles
cascade;

drop function if exists public.add_restaurant_creator_as_owner() cascade;
drop function if exists public.is_restaurant_owner(uuid) cascade;
drop function if exists public.is_public_menu_enabled(uuid) cascade;
drop function if exists public.is_restaurant_member(uuid) cascade;
