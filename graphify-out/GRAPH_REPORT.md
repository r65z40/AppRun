# Graph Report - AppRun  (2026-12-03)

## Corpus Check
- 148 files · ~166,190 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 4, .xml 4, .example 3)

## Summary
- 1534 nodes · 3684 edges · 82 communities (58 shown, 24 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fb48babd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- public.articles
- src/App.tsx
- data.ts
- Api
- admin/src/Premium.tsx
- ai.ts
- Ads.tsx
- app/src/Premium.tsx
- ads.ts
- Brand.tsx
- flash.ts
- Main
- Feed.tsx
- Algo.tsx
- ShareCard.tsx
- run.ts
- account.ts
- iphone-gratuit.js
- guard.ts
- edition.ts
- admin/src/Badges.tsx
- Essayer TITRE en vrai (environ 15 minutes)
- Topics.tsx
- pexels.ts
- src/mail.ts
- Règles pour Claude sur TITRE
- dates.ts
- headline.ts
- Referral.tsx
- 0014_premium.sql
- collect.ts
- À faire une fois (environ 1 heure, hors délais de validation Apple et Google)
- auth.users
- Sheets.tsx
- Back office TITRE
- TITRE : essayer l'app sur iPhone
- ui.tsx
- setup-sql.sh
- run-local.sh
- Invite.tsx
- public.ad_campaigns
- public.profiles
- 0022_reconnaissance.sql
- q
- C
- 0002_roles.sql
- Screens.tsx
- brand.ts
- algo.sql
- follow.sql
- Follow.tsx
- Passer sur un serveur à soi (plus tard)
- public.report_profile
- cron.sh
- app/App.tsx
- public
- 0010_lecteurs.sql
- admob.native.tsx
- feel.ts
- src/tdm.ts
- ref_react
- offline.native.ts
- notify.ts
- public.app_settings
- retention.sql

## God Nodes (most connected - your core abstractions)
1. `Main()` - 84 edges
2. `Api` - 74 edges
3. `public.profiles` - 68 edges
4. `public.articles` - 52 edges
5. `public.comments` - 41 edges
6. `auth.users` - 41 edges
7. `feel()` - 34 edges
8. `public.app_settings` - 33 edges
9. `App()` - 25 edges
10. `public.audit_log` - 25 edges

## Surprising Connections (you probably didn't know these)
- `Main()` --indirect_call--> `takeGift()`  [INFERRED]
  app/App.tsx → app/src/Invite.tsx
- `releaseY()` --calls--> `feel()`  [EXTRACTED]
  app/src/Feed.tsx → app/src/feel.ts
- `public.is_admin()` --reads_from--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0002_roles.sql → backend/supabase/migrations/0001_init.sql
- `public.handle_new_user()` --writes_to--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0005_settings.sql → backend/supabase/migrations/0001_init.sql
- `public.needs_admin()` --reads_from--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0005_settings.sql → backend/supabase/migrations/0001_init.sql

## Import Cycles
- 2-file cycle: `admin/src/data.ts -> admin/src/demo.ts -> admin/src/data.ts`

## Communities (82 total, 24 thin omitted)

### Community 0 - "public.articles"
Cohesion: 0.05
Nodes (70): articles_edition, articles_touch, comments_article, public.article_stats, public.articles, public.editions, public.is_staff(), public.raw_items (+62 more)

### Community 1 - "src/App.tsx"
Cohesion: 0.06
Nodes (62): ReaderTaste(), ADMIN_ONLY, ago(), AI_TABS, AIPage(), AITab, allowed(), App() (+54 more)

### Community 2 - "data.ts"
Cohesion: 0.04
Nodes (60): AppMessage, Article, Audience, AUDIENCES, AuditEntry, Comment, Dashboard, Edition (+52 more)

### Community 4 - "admin/src/Premium.tsx"
Cohesion: 0.08
Nodes (31): Codes(), FILTERS, live(), ok(), Period, PERIOD, Plan, PremiumApi (+23 more)

### Community 5 - "ai.ts"
Cohesion: 0.08
Nodes (46): api(), CardSchema, checkCard(), checkFlash(), clamp(), cleanFacts(), cleanStories(), EFFORT() (+38 more)

### Community 6 - "Ads.tsx"
Cohesion: 0.09
Nodes (34): AdsPage(), Campaign, CampaignForm(), days(), dayShift(), demoList, demoStats, Draft (+26 more)

### Community 7 - "app/src/Premium.tsx"
Cohesion: 0.12
Nodes (27): isPremium(), loadPlans(), MySub, mySubscription(), Plan, reloadMe(), day(), DEMO_PLANS (+19 more)

### Community 8 - "ads.ts"
Cohesion: 0.11
Nodes (22): AdMobCard(), admobOn(), startAdMob(), adHit(), ADMOB, ADS, DEMO, Ev (+14 more)

### Community 9 - "Brand.tsx"
Cohesion: 0.07
Nodes (43): Ab, AbTab(), abVerdict(), Brand, BrandPage(), COLORS, DAYS, FONT_CSS (+35 more)

### Community 10 - "flash.ts"
Cohesion: 0.14
Nodes (19): cost(), model(), usage, cfg, snapshot(), alerts(), args, AUTO (+11 more)

### Community 11 - "Main"
Cohesion: 0.11
Nodes (31): fetchPicks(), Main(), api(), blockAuthor(), deleteComment(), deviceId(), isLive(), legalText() (+23 more)

### Community 12 - "Feed.tsx"
Cohesion: 0.13
Nodes (25): flashTime(), Background(), blurred(), CardContent(), ColumnStack(), FactRow(), Feed(), goRub() (+17 more)

### Community 13 - "Algo.tsx"
Cohesion: 0.10
Nodes (20): AlgoConf, AlgoPage(), DEFAULTS, demoReader, demoStats, demoWords, Keyword, ok() (+12 more)

### Community 14 - "ShareCard.tsx"
Cohesion: 0.19
Nodes (14): rubricOf(), Job, plain(), Result, shareArticle(), ShareCardHost(), ShareCardView(), shareLink() (+6 more)

### Community 15 - "run.ts"
Cohesion: 0.16
Nodes (18): cardText(), cleanAngles(), doubtIssue(), minorIssue(), setRubricHints(), Story, dedupe(), key() (+10 more)

### Community 16 - "account.ts"
Cohesion: 0.11
Nodes (44): Account(), ago(), auth(), back(), blockedCount(), catchReferral(), claimReferral(), cleanCode() (+36 more)

### Community 17 - "iphone-gratuit.js"
Cohesion: 0.25
Nodes (4): app, { execSync }, fs, original

### Community 18 - "guard.ts"
Cohesion: 0.13
Nodes (13): AiStopped, budget, CardOut, Item, budget27, clean, invented, items (+5 more)

### Community 19 - "edition.ts"
Cohesion: 0.10
Nodes (26): pickAds(), EMOJIS, FLASHES, PHOTOS, RUBRIC_LIST, RUBRICS, BASE, buildColumns() (+18 more)

### Community 20 - "admin/src/Badges.tsx"
Cohesion: 0.11
Nodes (17): Badge, BadgeRow(), BadgesPage(), Conf, CONF, ConfPanel(), demo, demoHolders (+9 more)

### Community 21 - "Essayer TITRE en vrai (environ 15 minutes)"
Cohesion: 0.10
Nodes (17): Algorithme « Mon édition » (sans IA), Ce qui reste ouvert, Dernière minute, En local, Moteur de contenu TITRE, Sujets suivis, À brancher (une fois), 1. Supabase : créer la base et noter 3 valeurs (5 min) (+9 more)

### Community 22 - "Topics.tsx"
Cohesion: 0.12
Nodes (30): articleTopics(), DEMO_LIST, DEMO_WORDS, demoHas(), demoRead(), demoState(), demoTimeline(), DRAWER (+22 more)

### Community 23 - "pexels.ts"
Cohesion: 0.29
Nodes (10): findPhoto(), fromPexels(), fromUnsplash(), pexels(), pexelsOn(), PickedPhoto, PPhoto, unsplash() (+2 more)

### Community 25 - "src/mail.ts"
Cohesion: 0.22
Nodes (14): authPatch(), env(), main(), save(), Brand, brand(), env(), esc() (+6 more)

### Community 26 - "Règles pour Claude sur TITRE"
Cohesion: 0.40
Nodes (4): 1. Toujours le skill « ponytail », 2. Toujours la carte Graphify, 3. Rappels du projet, Règles pour Claude sur TITRE

### Community 27 - "dates.ts"
Cohesion: 0.54
Nodes (7): cap(), dayLabel(), fmt(), shortDay(), todayLabel(), tomorrowLabel(), yearLabel()

### Community 28 - "headline.ts"
Cohesion: 0.18
Nodes (6): BRAND, syncWidget(), WidgetProps, widget, widget, pushWidget()

### Community 29 - "Referral.tsx"
Cohesion: 0.15
Nodes (13): api, sb, Admin, Conf, CONF, ConfPanel(), date(), demo (+5 more)

### Community 30 - "0014_premium.sql"
Cohesion: 0.13
Nodes (24): promo_attempts_user, public.admin_grant_premium(), public.admin_revoke_premium(), public.admin_sub_events(), public.admin_subscribers(), public.apply_store_event(), public.expire_premium(), public.give_days() (+16 more)

### Community 31 - "collect.ts"
Cohesion: 0.18
Nodes (14): collect(), collectAll(), CollectResult, slug(), Source, arr(), clean(), FeedItem (+6 more)

### Community 32 - "À faire une fois (environ 1 heure, hors délais de validation Apple et Google)"
Cohesion: 0.22
Nodes (8): 1. Les stores, 2. RevenueCat (gratuit jusqu'à 2 500 $ de revenus par mois), 3. Le webhook (RevenueCat prévient la base), 4. L'app, Bon à savoir, Ce qui est déjà fait dans le code, TITRE Premium : mettre en route les abonnements, À faire une fois (environ 1 heure, hors délais de validation Apple et Google)

### Community 33 - "auth.users"
Cohesion: 0.11
Nodes (19): articles_audit, audit_log_at, comments_audit, flashes_audit, profiles_audit, public.admin_audit(), public.audit(), public.audit_log (+11 more)

### Community 34 - "Sheets.tsx"
Cohesion: 0.18
Nodes (21): BadgeIcons(), BadgeList(), BadgeToast(), pseudoColor(), ReaderCardView(), s, SavedTime(), Spark() (+13 more)

### Community 35 - "Back office TITRE"
Cohesion: 0.33
Nodes (5): Back office TITRE, Ce qu'on y fait, En local, Mettre en ligne (gratuit, GitHub Pages), Premier accès

### Community 36 - "TITRE : essayer l'app sur iPhone"
Cohesion: 0.22
Nodes (8): Ce qu'il faut, La vraie app sur iPhone sans payer (7 jours), La vraie app sur iPhone sans payer et sans Mac (7 jours), Lancer (5 minutes la première fois), Le widget « Titre du jour » (écran d'accueil), Pubs Google AdMob (remplissage), TITRE : essayer l'app sur iPhone, À essayer

### Community 38 - "ui.tsx"
Cohesion: 0.14
Nodes (12): BASE, BaseColors, derive(), DRAWER_MS, GRAD, GRAD3, mix(), SPRING (+4 more)

### Community 44 - "Invite.tsx"
Cohesion: 0.17
Nodes (16): currentMe(), myReferral(), Referral, referralLink(), TEXTS, fill(), Gift, GiftCta() (+8 more)

### Community 45 - "public.ad_campaigns"
Cohesion: 0.18
Nodes (15): public.ad_campaigns, public.ad_hit(), public.ad_stats, public.live_ads(), ad_impressions_at, ad_impressions_campaign, ad_impressions_device, ad_impressions_ip (+7 more)

### Community 46 - "public.profiles"
Cohesion: 0.13
Nodes (34): public.comment_votes, public.comments, public.profiles, public.reports, comments_guard, profiles_pseudo_lower, public.article_comments(), public.auto_hide_reported() (+26 more)

### Community 47 - "0022_reconnaissance.sql"
Cohesion: 0.10
Nodes (22): public.badge_holders(), public.badges, public.badges_of(), public.grant_badge(), public.reader_card(), public.track(), public.user_badges, public.user_reads (+14 more)

### Community 48 - "q"
Cohesion: 0.30
Nodes (6): Alert, sendTopicAlerts(), pool, q(), DIR, migrate()

### Community 49 - "C"
Cohesion: 0.18
Nodes (5): Boot(), bootBrand(), fetchConfig(), loadFont(), C

### Community 51 - "0002_roles.sql"
Cohesion: 0.47
Nodes (5): on_auth_user_created, profiles_guard, public.guard_profile(), public.handle_new_user(), public.is_admin()

### Community 52 - "Screens.tsx"
Cohesion: 0.12
Nodes (39): accountsOn, isoDay(), EmojiPicker(), feel(), GiftRow(), Bravo(), daysTxt(), Dot() (+31 more)

### Community 53 - "brand.ts"
Cohesion: 0.15
Nodes (15): AB, abVariant(), apply(), applyAb(), applyRules(), applyShare(), Config, DEF (+7 more)

### Community 62 - "Follow.tsx"
Cohesion: 0.16
Nodes (9): DEFAULTS, demoStats, fmt(), FollowConf, FollowPage(), ok(), real(), Stats (+1 more)

### Community 63 - "Passer sur un serveur à soi (plus tard)"
Cohesion: 0.25
Nodes (7): Ce qui est déjà prêt, Ce qui ne marchera plus pareil, Ce qui restera lié (et pourquoi), Coûts estimés par mois (ordre de grandeur, prix à vérifier le jour venu), Le serveur visé, Passer sur un serveur à soi (plus tard), Étapes, le jour venu

### Community 64 - "public.report_profile"
Cohesion: 0.18
Nodes (9): public.profile_reports, public.report_profile(), public.member_notes, public.suspend_user(), public.warn_user(), public.warning_seen(), public.warnings, profiles_pseudo_limit (+1 more)

### Community 68 - "app/App.tsx"
Cohesion: 0.08
Nodes (34): AccountAsk, App(), appScreen(), editionSig(), framed(), Overlay, Phase, pickDevice() (+26 more)

### Community 70 - "public"
Cohesion: 0.08
Nodes (23): engine_runs_started, public.engine_runs, public.dashboard(), public.suspend_user(), public.sync_premium(), public.setting_json(), public.setting_int(), public.ai_spend() (+15 more)

### Community 72 - "0010_lecteurs.sql"
Cohesion: 0.15
Nodes (13): comments_mode_guard, public.app_config(), public.app_messages, public.article_comments(), public.article_emoji_stats, public.article_emojis, public.guard_comments_mode(), public.set_setting() (+5 more)

### Community 73 - "admob.native.tsx"
Cohesion: 0.48
Nodes (6): AdMobCard(), admobOn(), M, startAdMob(), unit(), RULES

### Community 74 - "feel.ts"
Cohesion: 0.25
Nodes (5): Haptic, players, prefs, Sound, SOURCES

### Community 75 - "src/tdm.ts"
Cohesion: 0.43
Nodes (6): AI_BOTS, aiBotsBlocked(), aiRefusal(), get(), tdmReserved(), b

### Community 76 - "ref_react"
Cohesion: 0.19
Nodes (8): CostEstimate(), EFFORT, estimate(), eur(), fit(), Parts, PRICE, SpendDay

### Community 77 - "offline.native.ts"
Cohesion: 0.60
Nodes (3): file(), readOffline(), saveOffline()

### Community 78 - "notify.ts"
Cohesion: 0.27
Nodes (10): getLocal(), setLocal(), NOTIF, notifBody(), notifWanted(), onRecapTap(), parse(), schedule() (+2 more)

### Community 79 - "public.app_settings"
Cohesion: 0.07
Nodes (24): public.admin_settings(), public.app_settings, public.handle_new_user(), public.needs_admin(), public.set_setting(), public.set_setting(), public.set_setting(), public.has_insult() (+16 more)

## Knowledge Gaps
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Api` connect `Api` to `src/App.tsx`, `data.ts`, `admin/src/Premium.tsx`, `Ads.tsx`, `Brand.tsx`, `Algo.tsx`, `account.ts`, `admin/src/Badges.tsx`, `Referral.tsx`, `Follow.tsx`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `public.articles` be split into smaller, more focused modules?**
  _Cohesion score 0.05118601747815231 - nodes in this community are weakly interconnected._
- **Why does `auth.users` connect `auth.users` to `public.articles`, `public.report_profile`, `public`, `0010_lecteurs.sql`, `public.ad_campaigns`, `public.profiles`, `public.app_settings`, `0022_reconnaissance.sql`, `0002_roles.sql`, `0014_premium.sql`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `src/App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06321334503950835 - nodes in this community are weakly interconnected._
- **Why does `public.articles` connect `public.articles` to `auth.users`, `public`, `0010_lecteurs.sql`, `public.profiles`, `0022_reconnaissance.sql`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `data.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.041826923076923074 - nodes in this community are weakly interconnected._
- **Should `Api` be split into smaller, more focused modules?**
  _Cohesion score 0.03278688524590164 - nodes in this community are weakly interconnected._