-- Ryze Club V1 schema.
-- Source of truth: docs/initiatives/initiative-001-community-fitness-dubai/planning/architecture/data-model.md
-- Status values are text with CHECK constraints, not Postgres enums, so adding a value is a one-line change.

create extension if not exists postgis;
create extension if not exists citext;
create extension if not exists pg_trgm;

-- UUID v7: time-ordered, so primary-key indexes stay compact (design rule 11).
create or replace function uuid_v7() returns uuid
language plpgsql volatile as $$
declare
  ms bytea := substring(int8send((extract(epoch from clock_timestamp()) * 1000)::bigint) from 3);
  u bytea := uuid_send(gen_random_uuid());
begin
  u := overlay(u placing ms from 1 for 6);
  u := set_byte(u, 6, (get_byte(u, 6) & 15) | 112);
  return encode(u, 'hex')::uuid;
end $$;

create or replace function touch_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

-- ───────────── Places and activities ─────────────

create table cities (
  id        text primary key,
  name      text not null,
  timezone  text not null,
  is_live   boolean not null default false
);

create table areas (
  id        text primary key,
  city_id   text not null references cities(id),
  name      text not null,
  centre    geography(point, 4326) not null,
  boundary  geography(multipolygon, 4326)
);
create index areas_centre_gix on areas using gist (centre);

create table venues (
  id          uuid primary key default uuid_v7(),
  area_id     text not null references areas(id),
  name        text not null,
  location    geography(point, 4326) not null,
  directions  text,
  setting     text not null default 'outdoor' check (setting in ('indoor', 'outdoor', 'both')),
  created_at  timestamptz not null default now()
);
create index venues_location_gix on venues using gist (location);
create index venues_area_idx on venues (area_id);

create table activity_pillars (
  id          text primary key,
  name        text not null,
  line        text,
  sort_order  int not null default 0
);

create table activities (
  id            text primary key,
  pillar_id     text not null references activity_pillars(id),
  name          text not null,
  session_noun  text not null default 'session',
  level_label   text not null default 'Level',
  sort_order    int not null default 0
);

create table activity_levels (
  id           uuid primary key default uuid_v7(),
  activity_id  text not null references activities(id),
  code         text not null,
  name         text not null,
  sort_order   int not null default 0,
  unique (activity_id, code)
);

-- ───────────── People ─────────────

create table users (
  id                  uuid primary key default uuid_v7(),
  google_sub          text not null unique,
  email               citext not null unique,
  display_name        text not null,
  avatar_url          text,
  phone_e164          text check (phone_e164 ~ '^\+[1-9][0-9]{6,14}$'),
  home_area_id        text references areas(id),
  adult_confirmed_on  date,
  photo_consent       text not null default 'unasked' check (photo_consent in ('yes', 'no', 'unasked')),
  profile_public      boolean not null default false,
  show_in_standings   boolean not null default true,
  email_reminders     boolean not null default true,
  whatsapp_opt_in     boolean not null default false,
  locale              text not null default 'en',
  created_at          timestamptz not null default now(),
  last_seen_at        timestamptz,
  -- WhatsApp only with a phone number (D16, D37).
  check (not whatsapp_opt_in or phone_e164 is not null)
);

create table consent_records (
  id              uuid primary key default uuid_v7(),
  user_id         uuid not null references users(id) on delete cascade,
  kind            text not null check (kind in ('terms', 'privacy', 'photos', 'whatsapp', 'email')),
  granted         boolean not null,
  policy_version  text not null,
  source          text not null check (source in ('signup', 'settings', 'rsvp')),
  created_at      timestamptz not null default now()
);
create index consent_records_user_idx on consent_records (user_id, kind, created_at desc);

create table staff_roles (
  user_id     uuid not null references users(id) on delete cascade,
  role        text not null check (role in ('curator', 'admin')),
  granted_at  timestamptz not null default now(),
  primary key (user_id, role)
);

-- ───────────── Clubs and schedules ─────────────

create table clubs (
  id                 uuid primary key default uuid_v7(),
  slug               text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name               text not null,
  activity_id        text not null references activities(id),
  area_id            text not null references areas(id),
  description        text not null default '',
  level_note         text,
  what_to_bring      text,
  price_aed          int not null default 0 check (price_aed >= 0),
  price_note         text,
  payment_url        text check (payment_url ~ '^https://'),
  women_only         boolean not null default false,
  instagram_url      text check (instagram_url ~ '^https://'),
  whatsapp_url       text check (whatsapp_url ~ '^https://'),
  cover_photo_id     uuid,
  listing_status     text not null default 'draft'
                     check (listing_status in ('draft', 'listed', 'paused', 'hidden', 'removed')),
  last_confirmed_at  timestamptz,
  created_by         uuid references users(id) on delete set null,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);
create index clubs_browse_idx on clubs (activity_id, area_id) where listing_status = 'listed';
create index clubs_stale_idx on clubs (last_confirmed_at) where listing_status = 'listed';
create index clubs_name_trgm on clubs using gin (name gin_trgm_ops);
create trigger clubs_touch before update on clubs for each row execute function touch_updated_at();

create table club_levels (
  club_id   uuid not null references clubs(id) on delete cascade,
  level_id  uuid not null references activity_levels(id),
  primary key (club_id, level_id)
);

create table club_roles (
  club_id     uuid not null references clubs(id) on delete cascade,
  user_id     uuid not null references users(id) on delete cascade,
  role        text not null check (role in ('owner', 'co_organiser')),
  invited_by  uuid references users(id) on delete set null,
  created_at  timestamptz not null default now(),
  primary key (club_id, user_id)
);
create index club_roles_user_idx on club_roles (user_id);

create table club_claims (
  id          uuid primary key default uuid_v7(),
  club_id     uuid references clubs(id) on delete cascade,  -- null = asking for a new club
  user_id     uuid not null references users(id) on delete cascade,
  status      text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  note        text,
  decided_by  uuid references users(id) on delete set null,
  decided_at  timestamptz,
  created_at  timestamptz not null default now()
);
create unique index club_claims_one_pending on club_claims (club_id, user_id) where status = 'pending';

create table club_confirmations (
  id            uuid primary key default uuid_v7(),
  club_id       uuid not null references clubs(id) on delete cascade,
  confirmed_by  uuid references users(id) on delete set null,
  via           text not null check (via in ('app', 'message_link', 'curator')),
  created_at    timestamptz not null default now()
);
create index club_confirmations_club_idx on club_confirmations (club_id, created_at desc);

create table schedule_slots (
  id            uuid primary key default uuid_v7(),
  club_id       uuid not null references clubs(id) on delete cascade,
  venue_id      uuid not null references venues(id),
  weekday       smallint not null check (weekday between 0 and 6),  -- 0 = Sunday
  start_time    time not null,                                       -- city local time
  duration_min  int not null default 60 check (duration_min > 0),
  title         text not null,
  note          text,
  capacity      int check (capacity > 0),
  valid_from    date not null default current_date,
  valid_until   date,
  check (valid_until is null or valid_until >= valid_from)
);
create index schedule_slots_club_idx on schedule_slots (club_id);

create table sessions (
  id                  uuid primary key default uuid_v7(),
  club_id             uuid not null references clubs(id) on delete cascade,
  slot_id             uuid references schedule_slots(id) on delete set null,  -- null = one-off
  venue_id            uuid not null references venues(id),
  starts_at           timestamptz not null,
  ends_at             timestamptz not null,
  title               text not null,
  note                text,
  capacity            int check (capacity > 0),
  status              text not null default 'scheduled' check (status in ('scheduled', 'cancelled')),
  cancelled_at        timestamptz,
  cancel_reason       text,
  details_overridden  boolean not null default false,
  checked_in_at       timestamptz,  -- organiser finished check-in; from then on their marks decide (D42)
  created_at          timestamptz not null default now(),
  check (ends_at > starts_at),
  check ((status = 'cancelled') = (cancelled_at is not null)),
  unique (slot_id, starts_at)  -- generator job is safe to rerun
);
create index sessions_club_time_idx on sessions (club_id, starts_at);
create index sessions_time_idx on sessions (starts_at) where status = 'scheduled';

-- ───────────── Taking part ─────────────

create table club_invites (
  id           uuid primary key default uuid_v7(),
  club_id      uuid not null references clubs(id) on delete cascade,
  kind         text not null check (kind in ('member', 'co_organiser')),
  token_hash   text not null unique,  -- SHA-256 of the token; the token itself is never stored
  created_by   uuid references users(id) on delete set null,
  max_uses     int check (max_uses > 0),  -- null = unlimited (member links)
  use_count    int not null default 0,
  expires_at   timestamptz,
  revoked_at   timestamptz,
  created_at   timestamptz not null default now(),
  check (max_uses is null or use_count <= max_uses),
  -- Co-organiser links work once and expire (FR-34).
  check (kind <> 'co_organiser' or (max_uses = 1 and expires_at is not null))
);

create table club_members (
  club_id    uuid not null references clubs(id) on delete cascade,
  user_id    uuid not null references users(id) on delete cascade,
  source     text not null check (source in ('browse', 'quiz', 'invite_link', 'qr', 'whatsapp_share')),
  invite_id  uuid references club_invites(id) on delete set null,
  joined_at  timestamptz not null default now(),
  left_at    timestamptz,
  primary key (club_id, user_id)
);
create index club_members_user_idx on club_members (user_id) where left_at is null;

create table session_attendees (
  session_id         uuid not null references sessions(id) on delete cascade,
  user_id            uuid not null references users(id) on delete cascade,
  rsvp_status        text not null check (rsvp_status in ('going', 'cancelled', 'none')),  -- none = walk-in
  rsvp_at            timestamptz,
  rsvp_source        text check (rsvp_source in ('app', 'whatsapp_link', 'invite', 'quiz')),
  first_with_club    boolean not null default false,
  self_confirmed_at  timestamptz,
  checkin_status     text check (checkin_status in ('present', 'absent')),
  checked_in_by      uuid references users(id) on delete set null,
  checked_in_at      timestamptz,
  -- D42: the organiser's check-in wins; otherwise "I went" counts.
  outcome            text generated always as (
                       case
                         when checkin_status = 'present' then 'attended'
                         when checkin_status = 'absent' then 'no_show'
                         when self_confirmed_at is not null then 'attended'
                         else 'pending'
                       end) stored,
  created_at         timestamptz not null default now(),
  primary key (session_id, user_id),
  check ((rsvp_status = 'none') = (rsvp_at is null)),
  check ((checkin_status is null) = (checked_in_at is null))
);
create index session_attendees_user_idx on session_attendees (user_id);

-- ───────────── Streaks, milestones, seasons ─────────────

create table member_weeks (
  user_id      uuid not null references users(id) on delete cascade,
  week_start   date not null check (extract(isodow from week_start) = 1),  -- Monday (D40)
  reason       text not null check (reason in ('attended', 'club_cancelled', 'rest_week')),
  club_id      uuid references clubs(id) on delete set null,
  session_id   uuid references sessions(id) on delete set null,
  recorded_at  timestamptz not null default now(),
  primary key (user_id, week_start)
);
create index member_weeks_club_idx on member_weeks (club_id, week_start);

create table member_stats (
  user_id               uuid primary key references users(id) on delete cascade,
  current_streak_weeks  int not null default 0,
  longest_streak_weeks  int not null default 0,
  total_sessions        int not null default 0,
  rest_week_available   boolean not null default true,
  last_attended_on      date,
  updated_at            timestamptz not null default now()
);

create table milestones (
  code       text primary key,
  kind       text not null check (kind in ('first', 'streak', 'total')),
  threshold  int not null,
  name       text not null
);

create table milestone_awards (
  user_id         uuid not null references users(id) on delete cascade,
  milestone_code  text not null references milestones(code),
  awarded_at      timestamptz not null default now(),
  club_id         uuid references clubs(id) on delete set null,
  primary key (user_id, milestone_code)
);

create table seasons (
  id            uuid primary key default uuid_v7(),
  city_id       text not null references cities(id),
  name          text not null,
  starts_on     date not null,
  ends_on       date not null,
  target_weeks  int not null check (target_weeks between 1 and 12),
  created_at    timestamptz not null default now(),
  check (ends_on > starts_on)
);

create table season_clubs (
  season_id  uuid not null references seasons(id) on delete cascade,
  club_id    uuid not null references clubs(id) on delete cascade,
  joined_at  timestamptz not null default now(),
  primary key (season_id, club_id)
);

create table season_participants (
  season_id      uuid not null references seasons(id) on delete cascade,
  user_id        uuid not null references users(id) on delete cascade,
  weeks_counted  int not null default 0,
  completed_at   timestamptz,
  primary key (season_id, user_id)
);

-- ───────────── Photos and moderation ─────────────

create table posts (
  id                 uuid primary key default uuid_v7(),
  club_id            uuid not null references clubs(id) on delete cascade,
  session_id         uuid references sessions(id) on delete set null,
  author_id          uuid not null references users(id) on delete cascade,  -- account deletion removes posts (PDPL)
  caption            text check (char_length(caption) <= 280),
  consent_confirmed  boolean not null check (consent_confirmed),  -- D37
  pinned             boolean not null default false,
  status             text not null default 'visible'
                     check (status in ('visible', 'hidden_by_organiser', 'removed_by_curator')),
  created_at         timestamptz not null default now()
);
create index posts_club_idx on posts (club_id, pinned desc, created_at desc) where status = 'visible';

create table photos (
  id           uuid primary key default uuid_v7(),
  post_id      uuid not null references posts(id) on delete cascade,
  storage_key  text not null unique,
  width        int not null check (width > 0),
  height       int not null check (height > 0),
  blurhash     text,
  position     smallint not null default 0,
  unique (post_id, position)
);

alter table clubs add constraint clubs_cover_photo_fk
  foreign key (cover_photo_id) references photos(id) on delete set null;

create table photo_tags (
  photo_id    uuid not null references photos(id) on delete cascade,
  user_id     uuid not null references users(id) on delete cascade,
  tagged_by   uuid references users(id) on delete set null,
  created_at  timestamptz not null default now(),
  removed_at  timestamptz,
  primary key (photo_id, user_id)
);

-- FR-9 and D37: only people at that session who said yes to photos can be tagged.
create or replace function photo_tags_check() returns trigger
language plpgsql as $$
declare
  sess uuid;
  consent text;
begin
  select p.session_id into sess from photos ph join posts p on p.id = ph.post_id where ph.id = new.photo_id;
  select photo_consent into consent from users where id = new.user_id;
  if consent is distinct from 'yes' then
    raise exception 'This person has not agreed to appear in photos' using errcode = 'check_violation';
  end if;
  if sess is null or not exists (
    select 1 from session_attendees a where a.session_id = sess and a.user_id = new.user_id
  ) then
    raise exception 'Only people at this session can be tagged' using errcode = 'check_violation';
  end if;
  return new;
end $$;
create trigger photo_tags_check before insert on photo_tags for each row execute function photo_tags_check();

create table reports (
  id           uuid primary key default uuid_v7(),
  reporter_id  uuid references users(id) on delete set null,  -- null = signed-out visitor
  post_id      uuid references posts(id) on delete cascade,
  photo_id     uuid references photos(id) on delete cascade,
  club_id      uuid references clubs(id) on delete cascade,     -- wrong or outdated listing (FR-20)
  reason       text not null,
  status       text not null default 'open' check (status in ('open', 'actioned', 'dismissed')),
  resolved_by  uuid references users(id) on delete set null,
  resolved_at  timestamptz,
  created_at   timestamptz not null default now(),
  check (num_nonnulls(post_id, photo_id, club_id) = 1)
);
create index reports_open_idx on reports (created_at) where status = 'open';

-- ───────────── Links, messages, measures ─────────────

create table action_tokens (
  id            uuid primary key default uuid_v7(),
  token_hash    text not null unique,
  user_id       uuid not null references users(id) on delete cascade,
  purpose       text not null check (purpose in ('confirm_club', 'cancel_session', 'check_in')),
  club_id       uuid references clubs(id) on delete cascade,
  session_id    uuid references sessions(id) on delete cascade,
  expires_at    timestamptz not null,
  last_used_at  timestamptz,
  created_at    timestamptz not null default now(),
  check (expires_at <= created_at + interval '7 days')  -- FR-33
);

create table outbound_messages (
  id           uuid primary key default uuid_v7(),
  user_id      uuid references users(id) on delete cascade,
  channel      text not null check (channel in ('email', 'whatsapp', 'push')),
  template     text not null,
  dedupe_key   text not null unique,  -- e.g. reminder:<session>:<user>:<channel>
  payload      jsonb not null default '{}',
  send_after   timestamptz not null default now(),
  status       text not null default 'queued' check (status in ('queued', 'sent', 'failed', 'skipped')),
  attempts     int not null default 0,
  provider_id  text,
  last_error   text,
  sent_at      timestamptz,
  created_at   timestamptz not null default now()
);
create index outbound_messages_due_idx on outbound_messages (send_after) where status = 'queued';

-- Partitioned by month (design rule 12). A job adds next month's partition; the default catches anything missed.
create table analytics_events (
  id          bigint generated always as identity,
  name        text not null,
  user_id     uuid references users(id) on delete set null,
  club_id     uuid references clubs(id) on delete set null,
  session_id  uuid references sessions(id) on delete set null,
  props       jsonb not null default '{}',
  created_at  timestamptz not null default now(),
  primary key (id, created_at)
) partition by range (created_at);
create table analytics_events_default partition of analytics_events default;
create index analytics_events_name_idx on analytics_events (name, created_at);
