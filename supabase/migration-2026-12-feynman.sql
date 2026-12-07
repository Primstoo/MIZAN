-- Méthode Feynman (07/12/2026) : explications d'une notion par l'élève, notées par le tuteur.
-- Écritures par le serveur uniquement (clé service) ; l'élève relit ses propres essais.
create table if not exists public.feynman (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  module_slug text not null,
  notion text not null check (char_length(notion) <= 120),
  note smallint not null check (note between 0 and 10),
  explication text not null check (char_length(explication) <= 9000),
  retour jsonb not null,
  created_at timestamptz not null default now()
);
create index if not exists feynman_user_idx on public.feynman (user_id, module_slug, created_at desc);
alter table public.feynman enable row level security;
drop policy if exists "feynman: soi" on public.feynman;
create policy "feynman: soi" on public.feynman for select using ((select auth.uid()) = user_id);
revoke insert, update, delete on public.feynman from anon, authenticated;
