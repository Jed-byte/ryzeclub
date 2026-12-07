---
title: PRFAQ — Community fitness platform for Dubai
status: draft
created: 2026-10-07
updated: 2026-12-07
---

# PRFAQ — Community fitness platform for Dubai

Working name: **Ryze Club**. Tagline: *Find your people, keep showing up.*

This is a discovery input for product authors. Downstream teams should rely on the PRD, not this file.

> **Updated 22 November 2026.** The first version said Ryze Club was free and left payments out. Decisions D39 and D41 made paying per session the business model, so this file now describes it. The money model was checked with the validate-concept skill on 22 November; see "Money model" below and the update in `concept-verdict.md`.

## Press release (V1)

**Dubai, [date]** — Today Ryze Club launched a free home for Dubai's community sports clubs. New to the city, or just new to running or padel? Answer three questions and Ryze Club shows the friendly, regular clubs near you, with the next session, the pace or level, and who's going.

Until now, finding a club meant hunting through Instagram, asking friends and joining WhatsApp groups where a session time gets lost in chat. Clubs ran on three separate tools and each rebuilt the same website.

With Ryze Club, every club gets one page with its schedule, RSVPs and photos from every session, posted by the members who were there. Members get reminders, see who's coming, and keep a streak of sessions attended.

"I moved here knowing nobody. I found my Tuesday run in five minutes and I haven't missed a week since," says *[illustrative quote, to be replaced with a real one]*.

Free clubs stay free. Clubs that charge set their own price, and members pay it in the app in one tap. Start at [site].

### Honesty check on the release

- The benefit is specific: find a club, then keep going.
- Nothing depends on coaches, dietitians, supplements or ads. Payments are now in (D39): members pay the price the host sets, and Ryze keeps 10% of it.
- "Five minutes" and "haven't missed a week" are unproven and must be replaced with real pilot evidence before any public use.

## Customer FAQ

**Why not just use Instagram or ask a friend?**
Instagram shows one club at a time and rarely says the level, the next session or whether beginners are welcome. Ryze Club gives a filtered, maintained list. Whether people prefer this to their current habit is unproven.

**Why would my club bother with another site?**
It replaces the website clubs are already building for themselves, and adds RSVPs and a photo timeline that a WhatsApp group can't provide. Members supply most of the photos, so the organiser's job is light. Organiser adoption is unproven.

**Is this just another app I'll forget?**
The value is in the session loop: a reminder, who's going, photos afterwards and a streak. Browsing is only the first step. Retention is a hypothesis the pilot must test.

**How is this different from Playtomic, ClassPass or Timeleft?**
Playtomic books you a court. ClassPass sells credits for a class with whoever turns up. Timeleft matches you with strangers for one dinner. Ryze Club finds you your people: a club you join, the same faces every week, and the host who knows your name. You see who's going before you book, pay one clear price per session, and there's no subscription or credits. Running, padel, book clubs, supper clubs and dance sit in one app, so the people you meet at one can bring you to another.

**Will the listings be accurate?**
Clubs update their own page and the platform curates by hand at the start. Every listing shows when it was last confirmed. Data freshness is the biggest operational risk.

**Who can post photos, and can I remove one of me?**
Only people who RSVPed to or attended a session can post to it. Anyone can untag themselves or report a photo, and club organisers can hide posts.

**Is my data safe?**
V1 collects the minimum: name, contact for reminders, area, sport and level. No health or medical data.

**Is it free?**
Free clubs are free. For clubs that charge, you pay the price on the page and nothing else. The host has set it, and Ryze's fee comes out of their share, not on top.

**What if I pay and then can't go?**
For a club session, cancel 12 hours or more before and you get a full refund. For a private game or event with friends, paid means committed: you get your share back only if someone takes your spot. If the host cancels, everyone gets everything back.

**Who sees my profile when I ask to join something?**
Some clubs, and some private events, ask new members to request a place first. Only that club's organisers, or that event's host, see your request. They see your name, photo, work, area, Instagram, LinkedIn if you added it, and your attendance record. They don't see what other hosts said about you individually.

**Can I find one person to play with, or plan something with friends?**
Yes, with a plan. Choose whether it's for new people or just your mates, then whether you're playing something or doing something together. To find a partner, post a plan that needs one player, or three for doubles, with the level you want: a rating for chess, a pace for running, or a level for squash, tennis and the rest. People see whether they fit and ask to play, and you choose. If there's a court to pay for, the cost is split between everyone.

**Can I see what other members thought of a club or a host?**
Yes. Members who went can review a club or the host of an event. You see the average, how many people reviewed, what they mention most and the host's replies. Hosts can't delete reviews.

**Can people rate me?**
After a private event, the host answers one private question about each guest: would you host them again? Hosts see the answers added up when you ask to join something. Nobody sees star ratings of people, and you can always see your own attendance record.

**Can I find a coach or a dietitian?**
Not in V1. Coaches are a later option, at a 15% fee, once Ryze can check their qualifications and insurance (parked idea 4).

## Internal FAQ

**Who owns the club data?**
One named curator, at first the founder. Without this person the directory goes stale.

**What does it cost to run?**
Low. A web application, a database, a reminder channel and photo storage. No novel technology.

**What's the smallest credible V1?**
About 30 hand-picked run and community padel clubs, Dubai-wide, on a mobile-first website, aimed at newcomers.

**How does the money work?**
Members pay through Ziina straight into the host's account. Ryze keeps 10% of a club's price for members who found the club through Ryze, and 5% for members who joined from the organiser's own invite link (D60). It never holds session money. Private games and events with friends add a flat AED 3 per guest on top, so the organiser gets their full share back. How Ryze collects its 10% (a split at payment or a monthly invoice) is still open.

**What do comparable apps in Europe and Asia teach us, and what do we do differently?**
Researched 7 December 2026. Sources are in the claim ledger.

| Model | Examples | What they do | What Ryze does differently |
|---|---|---|---|
| Booking app taking a cut | Playtomic (Spain, 65+ countries), Playo (India) | Book a court or venue. The venue is the customer | Lists groups of people, not venues |
| Free organiser tools, self-serve hosts | Footy Addicts (UK), Heylo (US, UK), Meetup | Tools for clubs people already belong to; hosts organise outside the app | Helps people find a club, and keeps booking, payment, levels and reliability inside the app |
| Operator runs its own events | CeleBreak (Spain, Germany, Dubai), Timeleft (France, worldwide), Trevari (Korea) | Runs every game, dinner or book club itself and collects the money | Anyone can host, and the host is paid at booking |
| Multi-venue subscription | Urban Sports Club (Germany), ClassPass | One membership and credits for many studios | One price per session, no credits, the same people each week |

**Six things none of them combines:**

1. **A fee that's fair to hosts (D60).** 10% on members Ryze found, 5% on members the host brought.
2. **The host is paid at booking (D47, D60).** Money goes straight to the host's Ziina account, and Ryze never holds it.
3. **Clubs and Plans in one app (D57).** Regular clubs, plus one-off plans with new people or just mates. Shared costs add AED 3 per person, so the organiser gets their whole share back.
4. **Trust for meeting strangers (D49, D50, D53, D54).** Ask to join, attendance records, host reviews and levels per activity.
5. **Mind, Body and Soul together.** Timeleft only raised use from 1.4 to 2.2 experiences per member a month once it added running and drinks. Ryze starts with that range.
6. **Built for people new to Dubai.** Ladies-only sessions, early-morning sessions and a five-minute week for hosts (D30).

**Where Ryze is the same:** the booking fee is Playtomic's model, and running its own clubs at launch would be CeleBreak's or Trevari's. No feature is hard to copy.

**The lasting advantage, if it comes:** the most hosts in Dubai, a record of who turns up, and members' streaks, friends and regular clubs.

**The risk:** each comparable won by doing one thing well (courts, football, dinners or books). Breadth is Ryze's difference and its biggest risk. Launch narrow (3 areas, about 15 hosts, mostly Body and Soul) and widen once those clubs fill.

**Lessons to carry:**
- A 10% fee is realistic: Playtomic takes about 8% of bookings and says it is profitable.
- Users alone don't mean revenue: Playo has millions of users and little revenue.
- People pay for structured belonging, so a paid book club can work when it adds a host, a format and a commitment (Trevari).
- Grow city by city on revenue: Timeleft cut from 320 cities to 200 after growing too fast.
- Companies are a large channel (Urban Sports Club, CeleBreak for business).

**What is explicitly not in V1?**
Coaches, dietitians, 1:1 sessions, supplements, ads, a general social feed, comments, messaging, a native app, credential or licence checks, and medical or nutrition advice.

**What are the legal exposures?**
- Organising sports events in Dubai requires a Dubai Sports Council permit and insurance (Executive Council Resolution 1 of 2020). The platform lists sessions that clubs run; it does not organise them. The founder has deferred licensing work for V1; this is an accepted open risk.
- The UAE Personal Data Protection Law requires explicit consent and breach notification. Profiles shared when asking to join, and hosts' "would host again" answers, are personal data: members must be able to see their own record and have it corrected.
- Private events stay invite-only. Selling tickets to strangers can need an event permit in Dubai (D40).
- Ryze must never hold members' session money, so it stays a listing and payment tool and does not become an organiser or a payment service.
- Photos of identifiable people are sensitive. Untag, report and removal are requirements, not extras.

**How does it fail?**
A wrong schedule, a cancelled session, a poor match, an unwanted photo, or a club that stops updating. Mitigations: "last confirmed" dates, a report link on every listing and post, organiser moderation, and a plain filtered list as the fallback if the AI match is weak.

**Where does AI appear?**
Only in the three-question match. It ranks existing clubs. It gives no training, medical or nutrition advice.

**How will we know it works?**
See the success signals in `concept-verdict.md`.

## Claim ledger

| Claim | Status | Evidence or need |
|---|---|---|
| Demand for community sport in Dubai is large | Supported | Dubai Fitness Challenge 2025: 3M+ participants (WAM); Dubai Run: 307K (The National); padel growth (Redline Sports Club guide) |
| Padel court booking is solved by Playtomic | Supported | 73 of 91 Dubai clubs use it (Redline Sports Club guide, July 2026) |
| Clubs stitch together WhatsApp, a website and Instagram | User-stated | One example: The Padel Mob. Need more examples |
| Newcomers struggle to find a club | Assumed | Anecdotal press (GQ Middle East). No interviews |
| Newcomers to Dubai crave connection, and community is becoming a paid commodity | Weakly supported | Opinion piece: Raisa Malika, "Should Community Have a Cost?", *Half-Light*, p. 53 (read 14 Oct 2026). Describes Dubai as "a forever transient city" of immigrants "craving connection"; paid community events at 300–400 AED; events "ready for the reels". One writer's view, not research |
| Run clubs in Dubai are plentiful, especially at Kite Beach | Weakly supported | Same article ("I swear if I see another one setting off down Kite Beach"). Supports curation over adding more clubs |
| Clubs will keep their pages updated | Unproven | Pilot |
| Members will post photos if it takes under 30 seconds | Unproven | Pilot |
| Photos and streaks drive return visits | Unproven | Pilot |
| An AI match beats a filtered list | Unproven | Compare in pilot |
| Earlier social-sports apps (Duplays, 10) are inactive or weak | Unverified | Check current status |
| Hosts will accept Ryze keeping 10% of their price | Unproven | Ask the 15 pilot hosts before launch; watch for hosts asking members to pay in cash |
| Members prefer paying in the app to cash or a bank transfer | Unproven | Share of bookings paid through Ryze in the pilot |
| Ziina can take Ryze's fee automatically at payment | Unverified | Confirm with Ziina; otherwise invoice hosts monthly |
| Organisers of private games and events pay the venue first and struggle to collect | User-stated | Founder, 22 November 2026. Test with 5 organisers |
| "Paid means committed, unless someone takes your spot" feels fair to guests | Assumed | Watch drop-outs and complaints in the first events |
| Seeing a profile before saying yes makes hosts comfortable letting strangers in | User-stated | Founder, 22 November 2026 |
| A private "would host again" answer and attendance record deter no-shows | Assumed | Compare no-show rates before and after hosts see records |
| Mind and Soul clubs (workshops, sound baths, dance) pay more per booking than sport clubs | Supported (prototype prices) | Example prices AED 25 to 180; check real Dubai prices |
| The three-year take-home figures | Assumed | Every input in the take-home model is a planning guess |
| Reviews from members who went help newcomers choose and push hosts to stay reliable | Assumed | Compare bookings for clubs with and without reviews in the pilot |
| People will find one-on-one partners through Ryze instead of existing groups and apps | Unproven | Count posts filled within 48 hours in the pilot |
| Self-reported levels are honest enough to match on | Assumed | Watch "would play again" answers and reports after games |
| A lower 5% fee on members organisers bring themselves stops them moving those members off Ryze | Assumed | Compare paid bookings per club before and after; watch check-ins without bookings |
| Members will add friends and invite them to plans | Unproven | Share of plans with at least one friend invited in the pilot |
| A booking fee near 10% can sustain a sports booking app | Supported (company figures) | Playtomic: about €29–34M net revenue in 2025 on $400M+ of bookings, growing and profitable by its own account ([Fitt Insider](https://insider.fitt.co/press-release/playtomic-raises-over-e5-1-million-thanks-to-the-support-of-its-community/), [CB Insights](https://www.cbinsights.com/company/playtomic/financials)) |
| Large user numbers don't guarantee revenue | Supported (estimate) | Playo: about 5M users, about Rs 20.5 crore revenue in FY25 (aggregator estimate, [Indian Startup Times](https://www.indianstartuptimes.com/startup-deep-dive/playo-deep-dive/)) |
| Self-serve hosts can run a community at scale | Supported (company figures) | Footy Addicts: thousands of volunteer hosts, 100,000+ players ([Footy Addicts](https://footyaddicts.com/about), [blog](https://blog.footyaddicts.com/?p=736)) |
| People pay for structured social belonging | Supported (company figures) | Timeleft: €18M a year in subscription revenue and 150,000 people a month (CEO interview, [Substack](https://timfrin.substack.com/p/inside-timelefts-journey-to-connecting)); Trevari: paid book clubs at 190,000–290,000 won a season, 50%+ re-registered before Covid ([Korea JoongAng Daily](https://www.koreajoongangdaily.com/business/trevari-turns-pages-and-a-profit/10253366), [Asia Economy](https://www.asiae.co.kr/en/article/2020111907073540777)) |
| No comparable app charges hosts less for members they bring themselves | Assumed | Checked Playtomic, Heylo, Footy Addicts, CeleBreak, Timeleft, Trevari and Urban Sports Club only ([Heylo fees](https://www.heylo.com/help/platform-and-processing-fees)) |
| Members want Mind, Body and Soul in one app rather than one app per activity | Unproven | Share of members who book in more than one pillar in the pilot. Timeleft's move from 1.4 to 2.2 experiences a month after adding activities is indirect support |
| Companies will pay for staff to join clubs | Weakly supported | Urban Sports Club sold to Wellhub in 2025 at about $600M with a large company channel ([Invest in Berlin](https://www.invest-in.berlin/n/berlins-urban-sports-club-sold-for-600m-to-wellhub/)); CeleBreak sells company tournaments ([CeleBreak](https://celebreak.com/business/)) |
