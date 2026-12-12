-- Esquema do site Athus no Supabase (substitui as coleções do PocketBase/Skip Cloud).
-- Coleções de origem: users (auth), contact_requests, subscribers.

-- Perfis (campos extras da coleção users do PocketBase: name, company, avatar)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text default '' check (char_length(name) <= 255),
  company text default '',
  avatar_path text,
  is_admin boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.contact_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 200),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text default '' check (char_length(phone) <= 50),
  institution_type text default '' check (char_length(institution_type) <= 100),
  message text not null check (char_length(message) between 1 and 5000),
  legacy_id text unique, -- id do registro no PocketBase, usado só na importação
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_contact_requests_created on public.contact_requests (created_at desc);
create index idx_contact_requests_email on public.contact_requests (email);

create table public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  legacy_id text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index idx_subscribers_email on public.subscribers (lower(email));
create index idx_subscribers_created on public.subscribers (created_at desc);

-- updated_at automático
create or replace function public.set_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end; $$;
create trigger trg_profiles_updated before update on public.profiles for each row execute function public.set_updated_at();
create trigger trg_contact_updated before update on public.contact_requests for each row execute function public.set_updated_at();
create trigger trg_subscribers_updated before update on public.subscribers for each row execute function public.set_updated_at();

-- Cria o perfil quando alguém se cadastra
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, name, company)
  values (new.id, coalesce(new.raw_user_meta_data->>'name', ''), coalesce(new.raw_user_meta_data->>'company', ''));
  return new;
end; $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Admin
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce((select is_admin from public.profiles where id = (select auth.uid())), false);
$$;

-- O usuário não pode se promover a admin pelo site
create or replace function public.protect_is_admin() returns trigger
language plpgsql set search_path = '' as $$
begin
  if new.is_admin is distinct from old.is_admin
     and coalesce(auth.role(), '') <> 'service_role'
     and current_user not in ('postgres', 'supabase_admin') then
    raise exception 'is_admin não pode ser alterado pelo usuário';
  end if;
  return new;
end; $$;
create trigger trg_protect_is_admin before update on public.profiles for each row execute function public.protect_is_admin();

-- Excluir a própria conta (botão do painel)
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'não autenticado'; end if;
  delete from storage.objects where bucket_id = 'avatars' and owner = auth.uid();
  delete from auth.users where id = auth.uid();
end; $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- RLS
alter table public.profiles enable row level security;
alter table public.contact_requests enable row level security;
alter table public.subscribers enable row level security;

create policy "perfil: ler o próprio" on public.profiles
  for select to authenticated using (id = (select auth.uid()) or (select public.is_admin()));
create policy "perfil: editar o próprio" on public.profiles
  for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- Formulários públicos: qualquer visitante envia; só admin lê.
-- (No Skip, qualquer usuário logado conseguia listar todos os leads.)
create policy "contato: enviar" on public.contact_requests
  for insert to anon, authenticated with check (legacy_id is null);
create policy "contato: admin lê" on public.contact_requests
  for select to authenticated using ((select public.is_admin()));
create policy "newsletter: inscrever" on public.subscribers
  for insert to anon, authenticated with check (legacy_id is null);
create policy "newsletter: admin lê" on public.subscribers
  for select to authenticated using ((select public.is_admin()));

-- Storage para fotos de perfil (mesmos limites do PocketBase: 14 MB, imagens)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', true, 14680064,
        array['image/jpeg', 'image/png', 'image/svg+xml', 'image/gif', 'image/webp']);
create policy "avatar: enviar o próprio" on storage.objects
  for insert to authenticated with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "avatar: trocar o próprio" on storage.objects
  for update to authenticated using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "avatar: apagar o próprio" on storage.objects
  for delete to authenticated using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
