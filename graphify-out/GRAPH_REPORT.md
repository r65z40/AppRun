# Graph Report - AppRun  (2026-12-03)

## Corpus Check
- 151 files · ~169,127 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 4, .xml 4, .example 3)

## Summary
- 1563 nodes · 3744 edges · 81 communities (57 shown, 24 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `97045f76`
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
- config.ts
- algo.ts
- Feed.tsx
- Algo.tsx
- ShareCard.tsx
- run.ts
- Account.tsx
- iphone-gratuit.js
- public.flashes
- app/App.tsx
- admin/src/Badges.tsx
- Essayer TITRE en vrai (environ 15 minutes)
- Topics.tsx
- pexels.ts
- src/mail.ts
- Règles pour Claude sur TITRE
- account.ts
- headline.ts
- Referral.tsx
- 0014_premium.sql
- collect.ts
- À faire une fois (environ 1 heure, hors délais de validation Apple et Google)
- public.audit_log
- app/src/Badges.tsx
- Back office TITRE
- TITRE : essayer l'app sur iPhone
- selectStories
- setup-sql.sh
- run-local.sh
- Invite.tsx
- public.ad_campaigns
- public.comments
- 0022_reconnaissance.sql
- q
- flash.ts
- guard.ts
- Screens.tsx
- brand.ts
- algo.sql
- follow.sql
- Follow.tsx
- Passer sur un serveur à soi (plus tard)
- public.health
- cron.sh
- remote.ts
- public.profiles
- public.app_settings
- ref_react
- 0049_securite.sql
- src/tdm.ts
- Cost.tsx
- offline.native.ts
- public
- retention.sql

## God Nodes (most connected - your core abstractions)
1. `Main()` - 84 edges
2. `Api` - 76 edges
3. `public.profiles` - 70 edges
4. `public.articles` - 52 edges
5. `public.comments` - 42 edges
6. `auth.users` - 42 edges
7. `public.app_settings` - 35 edges
8. `feel()` - 34 edges
9. `public.audit_log` - 27 edges
10. `App()` - 26 edges

## Surprising Connections (you probably didn't know these)
- `Main()` --indirect_call--> `takeGift()`  [INFERRED]
  app/App.tsx → app/src/Invite.tsx
- `public.handle_new_user()` --writes_to--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0005_settings.sql → backend/supabase/migrations/0001_init.sql
- `public.needs_admin()` --reads_from--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0005_settings.sql → backend/supabase/migrations/0001_init.sql
- `profiles_pseudo_lower` --indexes--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0006_community.sql → backend/supabase/migrations/0001_init.sql
- `public.pseudo_free()` --reads_from--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0006_community.sql → backend/supabase/migrations/0001_init.sql

## Import Cycles
- 2-file cycle: `admin/src/data.ts -> admin/src/demo.ts -> admin/src/data.ts`

## Communities (81 total, 24 thin omitted)

### Community 0 - "public.articles"
Cohesion: 0.05
Nodes (68): articles_edition, articles_touch, comments_article, public.article_stats, public.articles, public.editions, public.is_staff(), public.raw_items (+60 more)

### Community 1 - "src/App.tsx"
Cohesion: 0.06
Nodes (64): ReaderTaste(), ADMIN_ONLY, ago(), AI_TABS, AIPage(), AITab, allowed(), App() (+56 more)

### Community 2 - "data.ts"
Cohesion: 0.04
Nodes (63): AppMessage, Article, Audience, AUDIENCES, AuditEntry, Comment, Dashboard, Edition (+55 more)

### Community 4 - "admin/src/Premium.tsx"
Cohesion: 0.08
Nodes (31): Codes(), FILTERS, live(), ok(), Period, PERIOD, Plan, PremiumApi (+23 more)

### Community 5 - "ai.ts"
Cohesion: 0.09
Nodes (30): CardSchema, checkCard(), checkFlash(), clamp(), cleanFacts(), cleanStories(), Flashes, FlashOut (+22 more)

### Community 6 - "Ads.tsx"
Cohesion: 0.09
Nodes (34): AdsPage(), Campaign, CampaignForm(), days(), dayShift(), demoList, demoStats, Draft (+26 more)

### Community 7 - "app/src/Premium.tsx"
Cohesion: 0.13
Nodes (26): isPremium(), loadPlans(), mySubscription(), redeemCode(), reloadMe(), day(), DEMO_PLANS, DRAWER (+18 more)

### Community 8 - "ads.ts"
Cohesion: 0.10
Nodes (24): AdMobCard(), admobOn(), startAdMob(), adHit(), ADMOB, ADS, DEMO, Ev (+16 more)

### Community 9 - "Brand.tsx"
Cohesion: 0.07
Nodes (43): Ab, AbTab(), abVerdict(), Brand, BrandPage(), COLORS, DAYS, FONT_CSS (+35 more)

### Community 10 - "config.ts"
Cohesion: 0.24
Nodes (4): cfg, snapshot(), fmt(), pauseMessage()

### Community 11 - "algo.ts"
Cohesion: 0.23
Nodes (12): fetchPicks(), deviceId(), legalText(), ping(), rpc(), flush(), loadMyEdition(), queue (+4 more)

### Community 12 - "Feed.tsx"
Cohesion: 0.11
Nodes (41): rubricOf(), summaryOf(), Background(), blurred(), CardContent(), ColumnStack(), EmojiPicker(), FactRow() (+33 more)

### Community 13 - "Algo.tsx"
Cohesion: 0.10
Nodes (20): AlgoConf, AlgoPage(), DEFAULTS, demoReader, demoStats, demoWords, Keyword, ok() (+12 more)

### Community 14 - "ShareCard.tsx"
Cohesion: 0.08
Nodes (30): SHARE, onShare(), Job, plain(), Result, shareArticle(), ShareCardHost(), ShareCardView() (+22 more)

### Community 15 - "run.ts"
Cohesion: 0.16
Nodes (18): cardText(), cleanAngles(), doubtIssue(), minorIssue(), setRubricHints(), Story, dedupe(), key() (+10 more)

### Community 16 - "Account.tsx"
Cohesion: 0.15
Nodes (30): Account(), auth(), back(), blockedCount(), catchReferral(), claimReferral(), cleanCode(), deleteAccount() (+22 more)

### Community 17 - "iphone-gratuit.js"
Cohesion: 0.25
Nodes (4): app, { execSync }, fs, original

### Community 18 - "public.flashes"
Cohesion: 0.29
Nodes (6): flashes_published, flashes_touch, public.flashes, public.engine_status(), flashes_run, public.engine_status()

### Community 19 - "app/App.tsx"
Cohesion: 0.06
Nodes (36): AccountAsk, App(), appScreen(), editionSig(), framed(), Overlay, Phase, pickDevice() (+28 more)

### Community 20 - "admin/src/Badges.tsx"
Cohesion: 0.11
Nodes (17): Badge, BadgeRow(), BadgesPage(), Conf, CONF, ConfPanel(), demo, demoHolders (+9 more)

### Community 21 - "Essayer TITRE en vrai (environ 15 minutes)"
Cohesion: 0.10
Nodes (17): Algorithme « Mon édition » (sans IA), Ce qui reste ouvert, Dernière minute, En local, Moteur de contenu TITRE, Sujets suivis, À brancher (une fois), 1. Supabase : créer la base et noter 3 valeurs (5 min) (+9 more)

### Community 22 - "Topics.tsx"
Cohesion: 0.12
Nodes (31): articleTopics(), DEMO_LIST, DEMO_WORDS, demoHas(), demoRead(), demoState(), demoTimeline(), DRAWER (+23 more)

### Community 23 - "pexels.ts"
Cohesion: 0.29
Nodes (10): findPhoto(), fromPexels(), fromUnsplash(), pexels(), pexelsOn(), PickedPhoto, PPhoto, unsplash() (+2 more)

### Community 25 - "src/mail.ts"
Cohesion: 0.22
Nodes (14): authPatch(), env(), main(), save(), Brand, brand(), env(), esc() (+6 more)

### Community 26 - "Règles pour Claude sur TITRE"
Cohesion: 0.40
Nodes (4): 1. Toujours le skill « ponytail », 2. Toujours la carte Graphify, 3. Rappels du projet, Règles pour Claude sur TITRE

### Community 27 - "account.ts"
Cohesion: 0.11
Nodes (33): Main(), ago(), api(), blockAuthor(), colorOf(), COLORS, deleteComment(), isLive() (+25 more)

### Community 28 - "headline.ts"
Cohesion: 0.18
Nodes (6): BRAND, syncWidget(), WidgetProps, widget, widget, pushWidget()

### Community 29 - "Referral.tsx"
Cohesion: 0.16
Nodes (12): sb, Admin, Conf, CONF, ConfPanel(), date(), demo, Recent (+4 more)

### Community 30 - "0014_premium.sql"
Cohesion: 0.13
Nodes (24): promo_attempts_user, public.admin_grant_premium(), public.admin_revoke_premium(), public.admin_sub_events(), public.admin_subscribers(), public.apply_store_event(), public.expire_premium(), public.give_days() (+16 more)

### Community 31 - "collect.ts"
Cohesion: 0.19
Nodes (14): collect(), collectAll(), CollectResult, slug(), Source, arr(), clean(), FeedItem (+6 more)

### Community 32 - "À faire une fois (environ 1 heure, hors délais de validation Apple et Google)"
Cohesion: 0.22
Nodes (8): 1. Les stores, 2. RevenueCat (gratuit jusqu'à 2 500 $ de revenus par mois), 3. Le webhook (RevenueCat prévient la base), 4. L'app, Bon à savoir, Ce qui est déjà fait dans le code, TITRE Premium : mettre en route les abonnements, À faire une fois (environ 1 heure, hors délais de validation Apple et Google)

### Community 33 - "public.audit_log"
Cohesion: 0.11
Nodes (14): articles_audit, audit_log_at, comments_audit, flashes_audit, profiles_audit, public.audit(), public.audit_log, public.dashboard() (+6 more)

### Community 34 - "app/src/Badges.tsx"
Cohesion: 0.33
Nodes (10): BadgeIcons(), BadgeList(), BadgeToast(), pseudoColor(), ReaderCardView(), s, SavedTime(), Spark() (+2 more)

### Community 35 - "Back office TITRE"
Cohesion: 0.33
Nodes (5): Back office TITRE, Ce qu'on y fait, En local, Mettre en ligne (gratuit, GitHub Pages), Premier accès

### Community 36 - "TITRE : essayer l'app sur iPhone"
Cohesion: 0.22
Nodes (8): Ce qu'il faut, La vraie app sur iPhone sans payer (7 jours), La vraie app sur iPhone sans payer et sans Mac (7 jours), Lancer (5 minutes la première fois), Le widget « Titre du jour » (écran d'accueil), Pubs Google AdMob (remplissage), TITRE : essayer l'app sur iPhone, À essayer

### Community 38 - "selectStories"
Cohesion: 0.24
Nodes (16): api(), EFFORT(), from(), judgeComments(), lightModel(), mockCard(), reviewText(), rubricList() (+8 more)

### Community 44 - "Invite.tsx"
Cohesion: 0.20
Nodes (16): currentMe(), myReferral(), Referral, referralLink(), TEXTS, fill(), Gift, GiftCta() (+8 more)

### Community 45 - "public.ad_campaigns"
Cohesion: 0.18
Nodes (15): public.ad_campaigns, public.ad_hit(), public.ad_stats, public.live_ads(), ad_impressions_at, ad_impressions_campaign, ad_impressions_device, ad_impressions_ip (+7 more)

### Community 46 - "public.comments"
Cohesion: 0.09
Nodes (37): public.comment_votes, public.comments, public.reports, comments_guard, profiles_pseudo_lower, public.article_comments(), public.auto_hide_reported(), public.guard_comment() (+29 more)

### Community 47 - "0022_reconnaissance.sql"
Cohesion: 0.11
Nodes (22): profiles_created, public.badge_holders(), public.badges, public.badges_of(), public.grant_badge(), public.track(), public.user_badges, public.user_reads (+14 more)

### Community 48 - "q"
Cohesion: 0.24
Nodes (7): Alert, sendTopicAlerts(), pool, q(), Light, DIR, migrate()

### Community 49 - "flash.ts"
Cohesion: 0.23
Nodes (15): cost(), model(), usage, alerts(), args, AUTO, flash(), fx (+7 more)

### Community 51 - "guard.ts"
Cohesion: 0.13
Nodes (13): AiStopped, budget, CardOut, Item, budget27, clean, invented, items (+5 more)

### Community 52 - "Screens.tsx"
Cohesion: 0.10
Nodes (40): accountsOn, cap(), dayLabel(), flashTime(), fmt(), isoDay(), shortDay(), todayLabel() (+32 more)

### Community 53 - "brand.ts"
Cohesion: 0.10
Nodes (26): getLocal(), setLocal(), abVariant(), apply(), applyAb(), applyRules(), applyShare(), bootBrand() (+18 more)

### Community 62 - "Follow.tsx"
Cohesion: 0.15
Nodes (10): api, DEFAULTS, demoStats, fmt(), FollowConf, FollowPage(), ok(), real() (+2 more)

### Community 63 - "Passer sur un serveur à soi (plus tard)"
Cohesion: 0.25
Nodes (7): Ce qui est déjà prêt, Ce qui ne marchera plus pareil, Ce qui restera lié (et pourquoi), Coûts estimés par mois (ordre de grandeur, prix à vérifier le jour venu), Le serveur visé, Passer sur un serveur à soi (plus tard), Étapes, le jour venu

### Community 64 - "public.health"
Cohesion: 0.18
Nodes (8): engine_runs_started, public.engine_runs, public.moderation_cost(), keep_setting_history, public.health(), public.keep_setting_history(), public.setting_history, public.setting_history_list()

### Community 68 - "remote.ts"
Cohesion: 0.10
Nodes (28): EMOJIS, FLASHES, PHOTOS, RUBRIC_LIST, RUBRICS, readOffline(), saveOffline(), AppMessage (+20 more)

### Community 70 - "public.profiles"
Cohesion: 0.15
Nodes (17): public.profiles, on_auth_user_created, profiles_guard, public.guard_profile(), public.handle_new_user(), public.is_admin(), public.reader_card(), public.profile_reports (+9 more)

### Community 72 - "public.app_settings"
Cohesion: 0.08
Nodes (26): public.admin_settings(), public.app_settings, public.handle_new_user(), public.needs_admin(), public.set_setting(), public.set_setting(), public.has_insult(), comments_mode_guard (+18 more)

### Community 73 - "ref_react"
Cohesion: 0.15
Nodes (8): Boot(), AdMobCard(), admobOn(), M, startAdMob(), unit(), RULES, C

### Community 74 - "0049_securite.sql"
Cohesion: 0.38
Nodes (6): comments_now, profiles_guard_dates, public.comment_now(), public.guard_profile_dates(), public.ping(), public.purge_reading_events()

### Community 75 - "src/tdm.ts"
Cohesion: 0.43
Nodes (6): AI_BOTS, aiBotsBlocked(), aiRefusal(), get(), tdmReserved(), b

### Community 76 - "Cost.tsx"
Cohesion: 0.31
Nodes (8): CostEstimate(), EFFORT, estimate(), eur(), fit(), Parts, PRICE, SpendDay

### Community 77 - "offline.native.ts"
Cohesion: 0.60
Nodes (3): file(), readOffline(), saveOffline()

### Community 79 - "public"
Cohesion: 0.09
Nodes (27): public.set_setting(), public.admin_audit(), public.delete_user(), public.set_banned(), public.set_banned(), public.suspend_user(), public.sync_premium(), public.setting_json() (+19 more)

## Knowledge Gaps
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Api` connect `Api` to `src/App.tsx`, `data.ts`, `admin/src/Premium.tsx`, `Ads.tsx`, `Brand.tsx`, `Algo.tsx`, `Account.tsx`, `admin/src/Badges.tsx`, `Referral.tsx`, `Follow.tsx`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `public.articles` be split into smaller, more focused modules?**
  _Cohesion score 0.052125100240577385 - nodes in this community are weakly interconnected._
- **Why does `auth.users` connect `public.comments` to `public.articles`, `public.audit_log`, `public.health`, `public.profiles`, `public.app_settings`, `public.ad_campaigns`, `public`, `0022_reconnaissance.sql`, `public.flashes`, `0014_premium.sql`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `src/App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0578386605783866 - nodes in this community are weakly interconnected._
- **Why does `public.app_settings` connect `public.app_settings` to `public.articles`, `public.audit_log`, `public.health`, `public.comments`, `public`, `public.flashes`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `data.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04038630377524144 - nodes in this community are weakly interconnected._
- **Should `Api` be split into smaller, more focused modules?**
  _Cohesion score 0.031746031746031744 - nodes in this community are weakly interconnected._