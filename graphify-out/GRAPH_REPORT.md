# Graph Report - AppRun  (2026-12-04)

## Corpus Check
- 156 files · ~176,028 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 4, .xml 4, .example 3)

## Summary
- 1623 nodes · 3904 edges · 81 communities (56 shown, 25 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1706ba18`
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
- edition.ts
- Brand.tsx
- Broadcast.tsx
- rpc
- Feed.tsx
- Algo.tsx
- Sheets.tsx
- run.ts
- account.ts
- iphone-gratuit.js
- guard.ts
- app/App.tsx
- admin/src/Badges.tsx
- Essayer TITRE en vrai (environ 15 minutes)
- Topics.tsx
- pexels.ts
- src/mail.ts
- Règles pour Claude sur TITRE
- Main
- headline.ts
- Referral.tsx
- public.profiles
- collect.ts
- À faire une fois (environ 1 heure, hors délais de validation Apple et Google)
- public.audit_log
- Account
- Back office TITRE
- TITRE : essayer l'app sur iPhone
- admob.native.tsx
- setup-sql.sh
- run-local.sh
- Invite.tsx
- public.ad_campaigns
- public.comments
- 0022_reconnaissance.sql
- q
- auth.users
- 0001_init.sql
- Screens.tsx
- brand.ts
- algo.sql
- follow.sql
- Follow.tsx
- Passer sur un serveur à soi (plus tard)
- public.health
- cron.sh
- remote.ts
- 0002_roles.sql
- public.app_settings
- ShareCard.tsx
- src/tdm.ts
- Cost.tsx
- offline.native.ts
- 0049_securite.sql
- retention.sql

## God Nodes (most connected - your core abstractions)
1. `Main()` - 85 edges
2. `Api` - 76 edges
3. `public.profiles` - 75 edges
4. `public.articles` - 54 edges
5. `auth.users` - 47 edges
6. `public.comments` - 42 edges
7. `public.app_settings` - 37 edges
8. `feel()` - 34 edges
9. `public.audit_log` - 29 edges
10. `App()` - 27 edges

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

## Communities (81 total, 25 thin omitted)

### Community 0 - "public.articles"
Cohesion: 0.07
Nodes (55): public.article_stats, public.articles, public.editions, public.reactions, public.rubrics, algo_keywords_retag, articles_topics, _cand (+47 more)

### Community 1 - "src/App.tsx"
Cohesion: 0.06
Nodes (64): ReaderTaste(), ADMIN_ONLY, ago(), AI_TABS, AIPage(), AITab, allowed(), App() (+56 more)

### Community 2 - "data.ts"
Cohesion: 0.04
Nodes (61): AppMessage, Article, AuditEntry, Comment, Dashboard, Edition, ENGINE_URL, EngineRun (+53 more)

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
Nodes (28): isPremium(), loadPlans(), mySubscription(), Plan, redeemCode(), reloadMe(), useMe(), day() (+20 more)

### Community 8 - "edition.ts"
Cohesion: 0.06
Nodes (43): admobOn(), adHit(), ADMOB, ADS, DEMO, Ev, flush(), key() (+35 more)

### Community 9 - "Brand.tsx"
Cohesion: 0.07
Nodes (43): Ab, AbTab(), abVerdict(), Brand, BrandPage(), COLORS, DAYS, FONT_CSS (+35 more)

### Community 10 - "Broadcast.tsx"
Cohesion: 0.11
Nodes (19): Broadcast, BroadcastPage(), demoList, demoSubs, emails(), empty, Kind, ok() (+11 more)

### Community 11 - "rpc"
Cohesion: 0.12
Nodes (11): fetchPicks(), legalText(), rpc(), flush(), loadMyEdition(), Pick, queue, resetTaste() (+3 more)

### Community 12 - "Feed.tsx"
Cohesion: 0.13
Nodes (31): AdMobCard(), flashTime(), rubricOf(), Background(), blurred(), CardContent(), ColumnStack(), EmojiPicker() (+23 more)

### Community 13 - "Algo.tsx"
Cohesion: 0.10
Nodes (20): AlgoConf, AlgoPage(), DEFAULTS, demoReader, demoStats, demoWords, Keyword, ok() (+12 more)

### Community 14 - "Sheets.tsx"
Cohesion: 0.09
Nodes (35): DRAWER, Mode, styles, BadgeIcons(), BadgeList(), BadgeToast(), pseudoColor(), ReaderCardView() (+27 more)

### Community 15 - "run.ts"
Cohesion: 0.11
Nodes (36): cardText(), cleanAngles(), cost(), doubtIssue(), minorIssue(), model(), setRubricHints(), Story (+28 more)

### Community 16 - "account.ts"
Cohesion: 0.12
Nodes (32): accountsOn, ago(), auth(), back(), catchReferral(), claimReferral(), cleanCode(), colorOf() (+24 more)

### Community 17 - "iphone-gratuit.js"
Cohesion: 0.25
Nodes (4): app, { execSync }, fs, original

### Community 18 - "guard.ts"
Cohesion: 0.13
Nodes (13): AiStopped, budget, CardOut, Item, budget27, clean, invented, items (+5 more)

### Community 19 - "app/App.tsx"
Cohesion: 0.09
Nodes (19): AccountAsk, App(), appScreen(), editionSig(), framed(), Overlay, Phase, pickDevice() (+11 more)

### Community 20 - "admin/src/Badges.tsx"
Cohesion: 0.11
Nodes (17): Badge, BadgeRow(), BadgesPage(), Conf, CONF, ConfPanel(), demo, demoHolders (+9 more)

### Community 21 - "Essayer TITRE en vrai (environ 15 minutes)"
Cohesion: 0.10
Nodes (17): Algorithme « Mon édition » (sans IA), Ce qui reste ouvert, Dernière minute, En local, Moteur de contenu TITRE, Sujets suivis, À brancher (une fois), 1. Supabase : créer la base et noter 3 valeurs (5 min) (+9 more)

### Community 22 - "Topics.tsx"
Cohesion: 0.12
Nodes (31): deviceId(), articleTopics(), DEMO_LIST, DEMO_WORDS, demoHas(), demoRead(), demoState(), demoTimeline() (+23 more)

### Community 23 - "pexels.ts"
Cohesion: 0.29
Nodes (10): findPhoto(), fromPexels(), fromUnsplash(), pexels(), pexelsOn(), PickedPhoto, PPhoto, unsplash() (+2 more)

### Community 25 - "src/mail.ts"
Cohesion: 0.19
Nodes (16): authPatch(), env(), main(), save(), Brand, brand(), env(), esc() (+8 more)

### Community 26 - "Règles pour Claude sur TITRE"
Cohesion: 0.40
Nodes (4): 1. Toujours le skill « ponytail », 2. Toujours la carte Graphify, 3. Rappels du projet, Règles pour Claude sur TITRE

### Community 27 - "Main"
Cohesion: 0.17
Nodes (19): Main(), api(), blockAuthor(), deleteComment(), isLive(), myEmojis(), myReactions(), myWarning() (+11 more)

### Community 28 - "headline.ts"
Cohesion: 0.18
Nodes (6): RUBRICS, syncWidget(), WidgetProps, widget, widget, pushWidget()

### Community 29 - "Referral.tsx"
Cohesion: 0.16
Nodes (12): sb, Admin, Conf, CONF, ConfPanel(), date(), demo, Recent (+4 more)

### Community 30 - "public.profiles"
Cohesion: 0.08
Nodes (46): public.profiles, public.set_banned(), public.suspend_user(), promo_attempts_user, public.admin_grant_premium(), public.admin_revoke_premium(), public.admin_sub_events(), public.admin_subscribers() (+38 more)

### Community 31 - "collect.ts"
Cohesion: 0.14
Nodes (15): collect(), collectAll(), CollectResult, slug(), Source, cfg, arr(), clean() (+7 more)

### Community 32 - "À faire une fois (environ 1 heure, hors délais de validation Apple et Google)"
Cohesion: 0.22
Nodes (8): 1. Les stores, 2. RevenueCat (gratuit jusqu'à 2 500 $ de revenus par mois), 3. Le webhook (RevenueCat prévient la base), 4. L'app, Bon à savoir, Ce qui est déjà fait dans le code, TITRE Premium : mettre en route les abonnements, À faire une fois (environ 1 heure, hors délais de validation Apple et Google)

### Community 33 - "public.audit_log"
Cohesion: 0.09
Nodes (19): articles_audit, audit_log_at, comments_audit, flashes_audit, profiles_audit, public.admin_audit(), public.audit(), public.audit_log (+11 more)

### Community 34 - "Account"
Cohesion: 0.22
Nodes (10): Account(), blockedCount(), deleteAccount(), emit(), Field(), readerCard(), setPseudo(), setShowBadges() (+2 more)

### Community 35 - "Back office TITRE"
Cohesion: 0.33
Nodes (5): Back office TITRE, Ce qu'on y fait, En local, Mettre en ligne (gratuit, GitHub Pages), Premier accès

### Community 36 - "TITRE : essayer l'app sur iPhone"
Cohesion: 0.22
Nodes (8): Ce qu'il faut, La vraie app sur iPhone sans payer (7 jours), La vraie app sur iPhone sans payer et sans Mac (7 jours), Lancer (5 minutes la première fois), Le widget « Titre du jour » (écran d'accueil), Pubs Google AdMob (remplissage), TITRE : essayer l'app sur iPhone, À essayer

### Community 38 - "admob.native.tsx"
Cohesion: 0.48
Nodes (6): AdMobCard(), admobOn(), M, startAdMob(), unit(), RULES

### Community 44 - "Invite.tsx"
Cohesion: 0.19
Nodes (19): currentMe(), myReferral(), Referral, referralLink(), fill(), Gift, GiftCta(), GiftNote() (+11 more)

### Community 45 - "public.ad_campaigns"
Cohesion: 0.18
Nodes (16): public.ad_campaigns, public.ad_hit(), public.ad_stats, public.live_ads(), ad_impressions_at, ad_impressions_campaign, ad_impressions_device, ad_impressions_ip (+8 more)

### Community 46 - "public.comments"
Cohesion: 0.10
Nodes (36): public.comment_votes, public.comments, public.reports, comments_guard, profiles_pseudo_lower, public.article_comments(), public.auto_hide_reported(), public.guard_comment() (+28 more)

### Community 47 - "0022_reconnaissance.sql"
Cohesion: 0.11
Nodes (19): profiles_created, public.badges, public.badges_of(), public.grant_badge(), public.reader_card(), public.track(), public.user_badges, public.user_reads (+11 more)

### Community 48 - "q"
Cohesion: 0.15
Nodes (14): Alert, sendExpo(), sendTopicAlerts(), B, env(), mail(), main(), push() (+6 more)

### Community 49 - "auth.users"
Cohesion: 0.14
Nodes (21): comments_mode_guard, public.app_config(), public.app_messages, public.article_emoji_stats, public.article_emojis, public.guard_comments_mode(), public.set_setting(), article_emojis_article (+13 more)

### Community 51 - "0001_init.sql"
Cohesion: 0.11
Nodes (20): articles_edition, articles_touch, comments_article, public.is_staff(), public.raw_items, public.sources, public.touch_updated_at(), raw_items_published (+12 more)

### Community 52 - "Screens.tsx"
Cohesion: 0.10
Nodes (42): cap(), dayLabel(), fmt(), isoDay(), shortDay(), todayLabel(), tomorrowLabel(), yearLabel() (+34 more)

### Community 53 - "brand.ts"
Cohesion: 0.09
Nodes (30): Boot(), DESABO, LEGAL, getLocal(), setLocal(), abVariant(), apply(), applyAb() (+22 more)

### Community 62 - "Follow.tsx"
Cohesion: 0.15
Nodes (10): api, DEFAULTS, demoStats, fmt(), FollowConf, FollowPage(), ok(), real() (+2 more)

### Community 63 - "Passer sur un serveur à soi (plus tard)"
Cohesion: 0.25
Nodes (7): Ce qui est déjà prêt, Ce qui ne marchera plus pareil, Ce qui restera lié (et pourquoi), Coûts estimés par mois (ordre de grandeur, prix à vérifier le jour venu), Le serveur visé, Passer sur un serveur à soi (plus tard), Étapes, le jour venu

### Community 64 - "public.health"
Cohesion: 0.12
Nodes (15): engine_runs_started, public.engine_runs, public.profile_reports, public.report_profile(), keep_setting_history, public.health(), public.keep_setting_history(), public.setting_history (+7 more)

### Community 68 - "remote.ts"
Cohesion: 0.10
Nodes (25): EMOJIS, FLASHES, PHOTOS, RUBRIC_LIST, readOffline(), saveOffline(), AppMessage, FlashRow (+17 more)

### Community 70 - "0002_roles.sql"
Cohesion: 0.47
Nodes (5): on_auth_user_created, profiles_guard, public.guard_profile(), public.handle_new_user(), public.is_admin()

### Community 72 - "public.app_settings"
Cohesion: 0.06
Nodes (32): public.admin_settings(), public.app_settings, public.handle_new_user(), public.needs_admin(), public.set_setting(), public.set_setting(), public.set_setting(), public.has_insult() (+24 more)

### Community 73 - "ShareCard.tsx"
Cohesion: 0.20
Nodes (13): Job, plain(), Result, shareArticle(), ShareCardHost(), ShareCardView(), shareLink(), shareOnWeb() (+5 more)

### Community 75 - "src/tdm.ts"
Cohesion: 0.43
Nodes (6): AI_BOTS, aiBotsBlocked(), aiRefusal(), get(), tdmReserved(), b

### Community 76 - "Cost.tsx"
Cohesion: 0.31
Nodes (8): CostEstimate(), EFFORT, estimate(), eur(), fit(), Parts, PRICE, SpendDay

### Community 77 - "offline.native.ts"
Cohesion: 0.60
Nodes (3): file(), readOffline(), saveOffline()

### Community 79 - "0049_securite.sql"
Cohesion: 0.38
Nodes (6): comments_now, profiles_guard_dates, public.ab_join(), public.comment_now(), public.guard_profile_dates(), public.ping()

## Knowledge Gaps
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Api` connect `Api` to `src/App.tsx`, `data.ts`, `Account`, `admin/src/Premium.tsx`, `Ads.tsx`, `Brand.tsx`, `Algo.tsx`, `admin/src/Badges.tsx`, `Referral.tsx`, `Follow.tsx`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `public.articles` be split into smaller, more focused modules?**
  _Cohesion score 0.06639839034205232 - nodes in this community are weakly interconnected._
- **Why does `auth.users` connect `auth.users` to `public.articles`, `public.audit_log`, `public.health`, `0002_roles.sql`, `public.app_settings`, `public.ad_campaigns`, `public.comments`, `0022_reconnaissance.sql`, `0001_init.sql`, `public.profiles`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `src/App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0578386605783866 - nodes in this community are weakly interconnected._
- **Why does `public.profiles` connect `public.profiles` to `public.articles`, `public.audit_log`, `public.health`, `0002_roles.sql`, `public.app_settings`, `public.comments`, `0022_reconnaissance.sql`, `0049_securite.sql`, `auth.users`, `0001_init.sql`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Should `data.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04195804195804196 - nodes in this community are weakly interconnected._
- **Should `Api` be split into smaller, more focused modules?**
  _Cohesion score 0.031746031746031744 - nodes in this community are weakly interconnected._