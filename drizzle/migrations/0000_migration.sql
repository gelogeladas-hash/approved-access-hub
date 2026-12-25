create type public.app_role as enum ('admin', 'seller', 'customer');
create type public.account_status as enum ('pending', 'approved', 'rejected', 'suspended');
create type public.product_status as enum ('draft', 'pending_review', 'published', 'rejected', 'unpublished');

-- Roles
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create policy "Users read own roles, admins read all" on public.user_roles
  for select to authenticated
  using (user_id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));

-- Profiles (one per account, with approval status)
create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique,
  email text,
  full_name text,
  avatar_url text,
  country text,
  preferred_language text not null default 'pt' check (preferred_language in ('pt', 'en')),
  status public.account_status not null default 'pending',
  status_changed_at timestamptz,
  status_changed_by uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index profiles_status_created_idx on public.profiles (status, created_at desc);
grant select on public.profiles to authenticated;
grant update (full_name, country, preferred_language, updated_at) on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;

create policy "Users read own profile, admins read all" on public.profiles
  for select to authenticated
  using (user_id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));
create policy "Users update own profile" on public.profiles
  for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create or replace function public.is_approved(_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.profiles where user_id = _user_id and status = 'approved')
$$;
revoke execute on function public.is_approved(uuid) from public, anon;
grant execute on function public.is_approved(uuid) to authenticated, service_role;

-- Called only by the server when someone signs in: creates the pending account.
create or replace function public.ensure_profile(_user_id uuid, _email text, _name text, _avatar text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (user_id, email, full_name, avatar_url)
  values (_user_id, _email, _name, _avatar)
  on conflict (user_id) do update
    set email = coalesce(excluded.email, public.profiles.email),
        avatar_url = coalesce(excluded.avatar_url, public.profiles.avatar_url);
  insert into public.user_roles (user_id, role)
  values (_user_id, 'customer')
  on conflict (user_id, role) do nothing;
end;
$$;
revoke execute on function public.ensure_profile(uuid, text, text, text) from public, anon, authenticated;
grant execute on function public.ensure_profile(uuid, text, text, text) to service_role;

-- Audit log
create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid,
  action text not null,
  target_type text not null,
  target_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index audit_logs_created_idx on public.audit_logs (created_at desc);
grant select on public.audit_logs to authenticated;
grant all on public.audit_logs to service_role;
alter table public.audit_logs enable row level security;
create policy "Admins read audit logs" on public.audit_logs
  for select to authenticated
  using ((select public.has_role((select auth.uid()), 'admin')));

-- Admin approves / rejects / suspends an account
create or replace function public.admin_set_account_status(_target uuid, _status public.account_status)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  _actor uuid := auth.uid();
  _previous public.account_status;
begin
  if _actor is null or not public.has_role(_actor, 'admin') then
    raise exception 'not_allowed';
  end if;
  if _target = _actor or public.has_role(_target, 'admin') then
    raise exception 'cannot_change_admin';
  end if;
  select status into _previous from public.profiles where user_id = _target for update;
  if not found then
    raise exception 'account_not_found';
  end if;
  update public.profiles
    set status = _status, status_changed_at = now(), status_changed_by = _actor, updated_at = now()
    where user_id = _target;
  insert into public.audit_logs (actor_id, action, target_type, target_id, details)
  values (_actor, 'account.status_changed', 'account', _target::text,
          jsonb_build_object('from', _previous, 'to', _status));
end;
$$;
revoke execute on function public.admin_set_account_status(uuid, public.account_status) from public, anon;
grant execute on function public.admin_set_account_status(uuid, public.account_status) to authenticated, service_role;

-- Catalogue reference data
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_pt text not null,
  name_en text not null,
  sort_order integer not null default 0
);
create table public.currencies (
  code text primary key,
  name_pt text not null,
  name_en text not null,
  symbol text not null,
  is_active boolean not null default true
);
grant select on public.categories, public.currencies to anon, authenticated;
grant all on public.categories, public.currencies to service_role;
alter table public.categories enable row level security;
alter table public.currencies enable row level security;
create policy "Anyone can read categories" on public.categories for select to anon, authenticated using (true);
create policy "Anyone can read currencies" on public.currencies for select to anon, authenticated using (true);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null,
  category_id uuid references public.categories(id) on delete set null,
  slug text not null unique,
  title text not null,
  description text not null default '',
  cover_path text,
  price_amount numeric(14,2) not null check (price_amount >= 0),
  promo_price_amount numeric(14,2) check (promo_price_amount is null or promo_price_amount >= 0),
  currency_code text not null references public.currencies(code),
  status public.product_status not null default 'draft',
  is_featured boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index products_seller_idx on public.products (seller_id);
create index products_category_idx on public.products (category_id);
create index products_currency_idx on public.products (currency_code);
create index products_status_published_idx on public.products (status, published_at desc);
grant select on public.products to anon, authenticated;
grant all on public.products to service_role;
alter table public.products enable row level security;
create policy "Anyone can read published products" on public.products
  for select to anon, authenticated using (status = 'published');

create table public.purchases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  product_id uuid not null references public.products(id) on delete restrict,
  order_number text not null,
  purchased_at timestamptz not null default now(),
  unique (user_id, product_id)
);
create index purchases_user_idx on public.purchases (user_id, purchased_at desc);
create index purchases_product_idx on public.purchases (product_id);
grant select on public.purchases to authenticated;
grant all on public.purchases to service_role;
alter table public.purchases enable row level security;
create policy "Users read own purchases" on public.purchases
  for select to authenticated using (user_id = (select auth.uid()));

insert into public.categories (slug, name_pt, name_en, sort_order) values
  ('business', 'Negócios', 'Business', 1),
  ('marketing', 'Marketing', 'Marketing', 2),
  ('finance', 'Finanças', 'Finance', 3),
  ('personal-development', 'Desenvolvimento Pessoal', 'Personal Development', 4),
  ('health-fitness', 'Saúde e Fitness', 'Health and Fitness', 5),
  ('education', 'Educação', 'Education', 6),
  ('technology', 'Tecnologia', 'Technology', 7),
  ('relationships', 'Relacionamentos', 'Relationships', 8),
  ('productivity', 'Produtividade', 'Productivity', 9),
  ('lifestyle', 'Estilo de Vida', 'Lifestyle', 10);

insert into public.currencies (code, name_pt, name_en, symbol) values
  ('AOA', 'Kwanza angolano', 'Angolan Kwanza', 'Kz'),
  ('USD', 'Dólar americano', 'US Dollar', '$'),
  ('EUR', 'Euro', 'Euro', '€');

-- The project owner's account: administrator, already approved.
insert into public.profiles (user_id, email, full_name, status, status_changed_at)
values ('db668944-2a3c-479b-9a39-ef8f0f4812a0', 'gelogeladas@gmail.com', 'Gelo Geladas', 'approved', now());
insert into public.user_roles (user_id, role) values
  ('db668944-2a3c-479b-9a39-ef8f0f4812a0', 'admin'),
  ('db668944-2a3c-479b-9a39-ef8f0f4812a0', 'customer');