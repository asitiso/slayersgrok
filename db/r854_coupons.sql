-- r854: coupons for the Slayers game (this game only; public.game_states belongs to another game and is NOT touched).
-- NOT applied automatically. Run once in the Supabase SQL editor (project gcwzinknuypollovcjsf) after review.
-- Master = Google login asitiso.woo@gmail.com (JWT email claim + app_metadata.provider = 'google').
-- Everyone signed in can only redeem through slayers_redeem_coupon(); only the master can read/write the tables.

-- only whitelisted resources (gold, gems, orbs, tickets, stone) with numeric amounts; subqueries are not allowed in CHECK, so it lives in a function
create or replace function public.slayers_reward_ok(r jsonb)
returns boolean language sql immutable
as $$
  select jsonb_typeof(r) = 'object'
     and r <> '{}'::jsonb
     and not exists (
       select 1 from jsonb_each(r) e
       where e.key not in ('gold','gems','orbs','tickets','stone') or jsonb_typeof(e.value) <> 'number'
     )
$$;

create table if not exists public.slayers_coupons (
  code        text primary key check (code ~ '^[A-Z0-9_-]{3,24}$'),
  reward      jsonb not null,
  max_uses    integer check (max_uses is null or max_uses >= 1),
  uses        integer not null default 0,
  expires_at  timestamptz,
  active      boolean not null default true,
  created_by  uuid default auth.uid(),
  created_at  timestamptz not null default now(),
  constraint slayers_coupons_reward_ok check (public.slayers_reward_ok(reward))
);

create table if not exists public.slayers_coupon_redeems (
  code         text not null references public.slayers_coupons(code) on delete cascade,
  user_id      uuid not null,
  redeemed_at  timestamptz not null default now(),
  primary key (code, user_id)
);

alter table public.slayers_coupons enable row level security;
alter table public.slayers_coupon_redeems enable row level security;

create or replace function public.slayers_is_master()
returns boolean language sql stable
as $$
  select lower(coalesce(auth.jwt() ->> 'email', '')) = 'asitiso.woo@gmail.com'
     and coalesce(auth.jwt() -> 'app_metadata' ->> 'provider', '') = 'google'
$$;

drop policy if exists slayers_coupons_master on public.slayers_coupons;
create policy slayers_coupons_master on public.slayers_coupons
  for all to authenticated
  using (public.slayers_is_master()) with check (public.slayers_is_master());

drop policy if exists slayers_coupon_redeems_master on public.slayers_coupon_redeems;
create policy slayers_coupon_redeems_master on public.slayers_coupon_redeems
  for select to authenticated using (public.slayers_is_master());

revoke all on public.slayers_coupons, public.slayers_coupon_redeems from anon;

create or replace function public.slayers_redeem_coupon(p_code text)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare
  v_uid  uuid := auth.uid();
  v_code text := upper(btrim(coalesce(p_code, '')));
  c      public.slayers_coupons%rowtype;
  r      jsonb := '{}'::jsonb;
  k      text;
  n      numeric;
begin
  if v_uid is null then return jsonb_build_object('ok', false, 'err', 'login'); end if;
  select * into c from public.slayers_coupons where code = v_code for update;
  if not found or not c.active then return jsonb_build_object('ok', false, 'err', 'invalid'); end if;
  if c.expires_at is not null and c.expires_at <= now() then return jsonb_build_object('ok', false, 'err', 'expired'); end if;
  if c.max_uses is not null and c.uses >= c.max_uses then return jsonb_build_object('ok', false, 'err', 'full'); end if;
  begin
    insert into public.slayers_coupon_redeems(code, user_id) values (v_code, v_uid);
  exception when unique_violation then
    return jsonb_build_object('ok', false, 'err', 'used');
  end;
  update public.slayers_coupons set uses = uses + 1 where code = v_code;
  -- clamp every amount to a whole number 0..1e9 before it leaves the server
  for k in select jsonb_object_keys(c.reward) loop
    n := least(1000000000, greatest(0, floor(coalesce((c.reward ->> k)::numeric, 0))));
    if n > 0 then r := r || jsonb_build_object(k, n); end if;
  end loop;
  return jsonb_build_object('ok', true, 'reward', r);
end;
$$;

revoke all on function public.slayers_redeem_coupon(text) from public, anon;
grant execute on function public.slayers_redeem_coupon(text) to authenticated;
