---
title: Decision log — PRD-001
created: 2026-10-07
updated: 2026-10-16
parent: prd.md
---

# Decision log — PRD-001

| # | Date | Decision | Type | Decided by | Rationale |
|---|---|---|---|---|---|
| D1 | 2026-10-07 | Build the community fitness platform; drop peptide and events comparison ideas | Decision | Founder | Peptides carry regulatory risk; events are crowded |
| D2 | 2026-10-07 | Solve a problem first; do not design for revenue in V1 | Decision | Founder | Stated priority |
| D3 | 2026-10-07 | Supplements and ads are out | Decision | Founder | "Clean" positioning; advertising rules |
| D4 | 2026-10-07 | Licensing, permits and credential checks are out of V1 | Accepted risk | Founder | Founder's call. Platform lists sessions and does not organise them. Legal confirmation is a follow-up |
| D5 | 2026-10-07 | No extra trust and safety work beyond report, untag and hide | Accepted risk | Founder | Founder's view that trust is adequate in Dubai |
| D6 | 2026-10-07 | Customer interviews skipped | Override | Founder | Founder is confident in demand. Research had recommended customer validation; unproven claims are carried into the PRD as pilot questions |
| D7 | 2026-10-07 | Coaches, dietitians and 1:1 are out of V1 | Decision | Founder, on recommendation | Second marketplace doubles the cold start. Sessions stay extensible |
| D8 | 2026-10-07 | Members can post photos tagged to a club and session | Decision | Founder | Users drive content; reduces dependence on organisers |
| D9 | 2026-10-07 | No general feed, comments or messaging in V1 | Decision | Recommended, not contested | Avoids an empty feed and limits moderation load |
| D10 | 2026-10-07 | Website first, no native app | Decision | Founder | "PRD for the website / platform" |
| D11 | 2026-10-07 | Launch scope: running and community padel, about 30 clubs, Dubai-wide | Assumption (A2) | Recommended; founder did not object | Needs explicit confirmation before handoff |
| D12 | 2026-10-07 | Attendance is self-confirmed and correctable by the organiser | Assumption (A3) | Author | Simplest workable approach; open to change in design |
| D13 | 2026-10-07 | Concept verdict: proceed, strength medium | Status | Validation | See `discovery/concept-verdict.md` |
| D14 | 2026-10-07 | PRD status set to `draft` | Status | Author | Four blockers open; handoff-ready needs founder approval |
| D15 | 2026-10-07 | Product name is Ryze Club | Decision | Founder | Name availability check is a follow-up |
| D17 | 2026-10-07 | Launch scope: running, community padel, community yoga/pilates; golf and partner-finding later | Decision | Founder | Confirms A2; sport-specific level field keeps golf easy to add |
| D18 | 2026-10-07 | Founder is the curator for the pilot | Decision | Founder | |
| D19 | 2026-10-07 | Gamified streaks are in V1: milestones, streak rest week, club standings, share card (FR-22 to FR-25) | Decision | Founder | "That's how we hold them" |
| D20 | 2026-10-07 | Streak rewards (cashback on supplements, diet plans, free 1:1, coaching) are future, not V1; record kept rewards-ready (FR-26) | Decision | Founder | Supplements remain out for now (D3); stronger attendance checks needed before rewards |
| D21 | 2026-10-07 | PRD status changed to `handoff-ready`; PRD review skipped, moving straight to design | Status | Founder | Explicit approval; no open blockers |
| D22 | 2026-10-07 | Visual direction: the blend (photo-led club pages, session bar, streak-led member home) | Decision | Founder | See `ux/explorations/explore-001-visual-direction.md` |
| D23 | 2026-10-07 | No waiting list; follow a club without RSVP; launch areas Marina, JVC, Dubai Hills, Downtown, Jumeirah, Palm, Mirdif | Decision | Founder | |
| D24 | 2026-10-07 | Standings on by default with opt-out; one streak rest week returning after four weeks | Decision | Founder | |
| D25 | 2026-10-07 | Milestones extended to 26, 52 and 104 weeks and 250 and 500 sessions | Decision | Founder | "Think big"; long-standing members keep a goal |
| D26 | 2026-10-07 | Organisers see who RSVPed and did not turn up | Decision | Founder | Useful for capacity-limited sessions; other members never see it |
| D27 | 2026-10-07 | Early-session reminders go at 19:00 the evening before | Decision | Founder | |
| D28 | 2026-10-07 | A week counts for the streak when the member's RSVPed session was cancelled by the club | Decision | Founder | Fairness; does not add to total sessions |
| D16 | 2026-10-07 | Sign-in with Google; reminders by email and by WhatsApp with opt-in | Decision | Founder | Phone number is optional and only for WhatsApp |
| D29 | 2026-10-12 | Add retention features to V1: first-timer welcome, win-back message, seasons, share-to-WhatsApp links, organiser check-in (FR-27 to FR-29, FR-31, FR-32) | Decision | Founder, on recommendation | People return for people; most drop-off is after the first visit; lapsed members otherwise hear nothing |
| D30 | 2026-10-12 | Organiser effort budget: a routine week takes under five minutes on a phone; new regular organiser tasks need founder approval | Decision | Founder | "Make sure it's easier for organisers to manage"; organiser workload is make-or-break (concept verdict) |
| D31 | 2026-10-12 | Weekly organiser summary replaces routine organiser messages; organisers act from message links (FR-30, FR-33) | Decision | Founder, on recommendation | Brings the organiser's week into one message they already read |
| D32 | 2026-10-12 | Curator pre-fills every claimed page; co-organisers can be invited by link (FR-34, FR-35) | Decision | Founder, on recommendation | Organisers check rather than type; WhatsApp groups are where co-organisers are found |
| D33 | 2026-10-12 | Seasons are run by the curator in V1; clubs join with one tap; no prizes with real value | Decision | Founder, on recommendation | Keeps organiser effort near zero and stays within D20 |
| D34 | 2026-10-12 | The organiser experience is a separate app with its own look and tabs, sharing data with the member app | Decision | Founder | Usability session: the organiser view sat inside the member app and needed to be a completely different view |
| D35 | 2026-10-12 | Organisers can invite members by link, WhatsApp message and QR code from the first screen; invited members land on a Join panel (FR-36) | Decision | Founder | Organisers asked how members get onboarded; growing the club from existing WhatsApp groups is the organiser's first job |
| D36 | 2026-10-12 | The one-off page checklist moves off the organiser's first screen into the Club tab | Decision | Founder | It took prime space every visit after it stopped being useful |
| D37 | 2026-10-16 | Add consent safeguards: photo consent asked before the first RSVP, the poster confirms everyone pictured agreed, profile sharing is an explicit choice, members must be 18 or older, reminders only to opted-in members, data hosted in the UAE or under PDPL-level contracts | Decision | Founder, on recommendation | UAE legal check: Cybercrime Law Article 44 (photos without consent), PDPL (consent, transfers), Child Digital Safety Law (under-13s), telemarketing rules. A UAE lawyer reviews before launch |
| D38 | 2026-11-10 | Build the real app in TypeScript: Expo for iPhone, Android and web, our own Node API and Postgres with PostGIS, hosted in a UAE cloud region | Decision | Founder, on recommendation | Best fit for the UAE (data stays in the country), with AI, location and social account links planned |
| D39 | 2026-11-10 | No subscriptions in the MVP, neither annual nor monthly. Members pay each community per session, at the price its organiser sets; Ryze Club takes its fee per booking | Decision | Founder | Keeps the MVP simple and tied to sessions people actually attend; the parked annual and trial paywall ideas are dropped for the MVP |
| D40 | 2026-11-10 | One-off events with friends (brunch, yacht day) go in V2: any member creates one, tags it Mind, Body or Soul, sends a private link, and friends each pay their share into the host's Ziina; refunds if the minimum isn't reached | Decision | Founder | Collecting friends' shares is a common chore, and invites bring new members. Narrowed to invite-only events; public ticketed events can need a permit in Dubai |
| D41 | 2026-11-17 | The MVP (phase 1) is find, book and pay per session for about 15 hosts in 3 Dubai areas. Streaks, photos, standings, thanks, full profiles, the quiz's later extras, the organiser members view, Stripe and Abu Dhabi move to phases 2 to 4. The prototype shows the MVP by default; Demo can preview later phases | Decision | Founder | "Too much is happening": a design review (26/40) and a Laws of UX review found high cognitive load on every screen. Cutting to the core loop also lowers the first raise to about AED 0.3M |
| D42 | 2026-11-18 | Every member feature ships with its host and manager counterpart in the same change, or the implementation plan's "Hosts mirror members" table says why not. Hosts can now add, edit and remove weekly and one-off sessions, and set activity, area, levels and Ladies only | Decision | Founder | Hosts couldn't manage sessions in the prototype, and member filters (Mind, Body, Soul, area, level, Ladies only) had no host-side setting |
| D43 | 2026-11-18 | Home's top clubs are picked by a rule, not by hand: one per Mind, Body and Soul, the club with the soonest session that still has spots, in your area or city (Dubai by default), rotating daily on ties. Each club's cover photo is chosen by its host from their photos, with consent; until they choose, it is the club's first photo | Decision | Founder | The top club was hard-coded, and nobody could choose the cover photo in the MVP. No paid placement: the top spot is earned by having a session with spots soon |
| D44 | 2026-11-18 | Seal is the default colour theme: navy and seal blue, with crimson pink only on buttons. Type is Big Shoulders Display for headings and Figtree for text. Other themes stay in Demo for comparison | Decision | Founder | Chosen after comparing six themes on different top clubs |
| D39 | 2026-12-08 | Keep Mind, Body and Soul pillars and non-sport clubs in the data model | Decision | Founder | See `../../architecture/data-model.md` |
| D40 | 2026-12-08 | A streak week runs Monday to Sunday in the club's city time | Decision | Founder | |
| D41 | 2026-12-08 | The pilot is Dubai only; Abu Dhabi is kept in the data but not listed | Decision | Founder | Answers the open question on Abu Dhabi |
| D42 | 2026-12-08 | When the organiser has checked a session in, their check-in decides attendance; otherwise the member's "I went" counts | Decision | Founder | Refines D12 |
| D43 | 2026-12-08 | No payments in the app; an organiser can add their club's own payment link, and members are sent there | Decision | Founder | Keeps D2 |
| D44 | 2026-12-08 | "Ladies only" is a single on/off setting on a club for now | Decision | Founder | Other "who it's for" labels can come later |
