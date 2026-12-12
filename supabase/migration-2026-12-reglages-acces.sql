-- Réglages pilotés depuis Suivi admin (12/12/2026) : période gratuite d'ouverture et retour des limites.
-- Une ligne par réglage ; seule la clé service (serveur) lit et écrit : RLS active, aucune règle pour les élèves.
create table if not exists public.reglages (
  cle text primary key,
  valeur jsonb not null,
  maj_le timestamptz not null default now(),
  maj_par text
);
alter table public.reglages enable row level security;
revoke all on public.reglages from anon, authenticated;
