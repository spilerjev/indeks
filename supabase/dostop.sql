-- indeks. - pravice dostopa po računu (entitlements)
-- RAZLIČICA: 1 (18. 12. 2026)
-- Zaženi v projektu Indeks, NE v family-portal: SQL Editor -> New query -> prilepi -> Run. Varno za ponovni zagon.
-- Predpogoj: nič (tabela se veže samo na auth.users).
--
-- KAJ JE TO
--   Ena vrstica = en račun sme videti en obseg vsebine. Danes to odpira predogled fakultete (obseg 'fs'),
--   kasneje bodo iste vrstice nastajale ob nakupu (semester, predmet) ali s kodo.
--   Aplikacija bere samo prek my_access(); pisati sme samo lastnik baze (SQL Editor) oziroma kasneje strežniška funkcija
--   za plačila (service_role). Uporabnik si pravice NE more dodeliti sam.
--
-- OBSEG (scope) je prosto besedilo, vedno z začetkom fakultete:
--   'fs'                              cela fakulteta (predogled, darilo)
--   'ef/s2'                           en semester (id semestra iz data.json)
--   'fs/fs-rrp-y1s1'                  en semester FS
--   'fs/fs-rrp-y1s1/fs-statika'       en predmet
--   ID semestrov in predmetov se nikoli ne spreminjajo (ids-manifest), zato obseg ostane veljaven.
--
-- POZOR: dokler je vsebina v javnem svežnju (preview.js), ta tabela skrije samo vmesnik. Pravi zaklep pride,
--   ko vsebino izdaja strežnik glede na te vrstice.
--
-- DODELITEV (primer; vrstic z resničnimi računi NE shranjuj v repozitorij):
--   insert into public.entitlements (user_id, scope, source, note)
--   values ('00000000-0000-0000-0000-000000000000', 'fs', 'rocno', 'predogled FS')
--   on conflict (user_id, scope) do update set valid_until = excluded.valid_until, source = excluded.source, note = excluded.note;
-- ODVZEM:
--   delete from public.entitlements where user_id = '...' and scope = 'fs';

create table if not exists public.entitlements (
  user_id     uuid        not null references auth.users(id) on delete cascade,   -- izbris računa pobriše tudi pravice
  scope       text        not null check (length(scope) between 1 and 120 and scope ~ '^[a-z0-9-]+(/[a-z0-9-]+){0,2}$'),
  source      text        not null default 'rocno' check (source in ('rocno', 'nakup', 'koda')),
  valid_until timestamptz,                                                         -- null = brez roka
  note        text,                                                                -- interna opomba (aplikacija je ne bere)
  created_at  timestamptz not null default now(),
  primary key (user_id, scope)
);

alter table public.entitlements enable row level security;
-- brez politik in brez pravic: tabele odjemalec ne bere in ne piše neposredno, samo prek my_access()
revoke all on public.entitlements from anon, authenticated;

-- Veljavni obsegi prijavljenega računa, npr. ["fs","ef/s2"]. Neprijavljen dobi [].
create or replace function public.my_access()
returns jsonb
language sql
security definer
stable
set search_path = public
as $$
  select coalesce(jsonb_agg(e.scope order by e.scope), '[]'::jsonb)
  from public.entitlements e
  where e.user_id = auth.uid() and (e.valid_until is null or e.valid_until > now());
$$;
revoke all on function public.my_access() from public, anon;
grant execute on function public.my_access() to authenticated;
