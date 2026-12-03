# Graph Report - AppRun  (2026-12-03)

## Corpus Check
- 150 files · ~168,392 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 4, .xml 4, .example 3)

## Summary
- 1555 nodes · 3727 edges · 80 communities (56 shown, 24 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0636c786`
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
- ref_react_native
- Feed.tsx
- Algo.tsx
- ShareCard.tsx
- run.ts
- account.ts
- iphone-gratuit.js
- 0024_sujets_suivis.sql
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
- public.profiles
- collect.ts
- À faire une fois (environ 1 heure, hors délais de validation Apple et Google)
- public.audit_log
- Sheets.tsx
- Back office TITRE
- TITRE : essayer l'app sur iPhone
- selectStories
- setup-sql.sh
- run-local.sh
- Invite.tsx
- public.ad_campaigns
- auth.users
- public
- q
- 0002_roles.sql
- Screens.tsx
- brand.ts
- algo.sql
- follow.sql
- Follow.tsx
- Passer sur un serveur à soi (plus tard)
- public.health
- cron.sh
- app/App.tsx
- public.engine_status
- 0010_lecteurs.sql
- admob.native.tsx
- feel.ts
- src/tdm.ts
- ref_react
- offline.native.ts
- public.app_settings
- retention.sql

## God Nodes (most connected - your core abstractions)
1. `Main()` - 84 edges
2. `Api` - 76 edges
3. `public.profiles` - 69 edges
4. `public.articles` - 52 edges
5. `auth.users` - 42 edges
6. `public.comments` - 41 edges
7. `public.app_settings` - 35 edges
8. `feel()` - 34 edges
9. `App()` - 26 edges
10. `public.audit_log` - 26 edges

## Surprising Connections (you probably didn't know these)
- `releaseY()` --calls--> `feel()`  [EXTRACTED]
  app/src/Feed.tsx → app/src/feel.ts
- `public.is_admin()` --reads_from--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0002_roles.sql → backend/supabase/migrations/0001_init.sql
- `public.handle_new_user()` --writes_to--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0005_settings.sql → backend/supabase/migrations/0001_init.sql
- `public.needs_admin()` --reads_from--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0005_settings.sql → backend/supabase/migrations/0001_init.sql
- `profiles_pseudo_lower` --indexes--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0006_community.sql → backend/supabase/migrations/0001_init.sql

## Import Cycles
- 2-file cycle: `admin/src/data.ts -> admin/src/demo.ts -> admin/src/data.ts`

## Communities (80 total, 24 thin omitted)

### Community 0 - "public.articles"
Cohesion: 0.10
Nodes (36): articles_edition, articles_touch, comments_article, public.article_stats, public.articles, public.editions, public.is_staff(), public.reactions (+28 more)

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
Cohesion: 0.06
Nodes (46): AiStopped, budget, CardOut, CardSchema, checkCard(), checkFlash(), clamp(), cleanAngles() (+38 more)

### Community 6 - "Ads.tsx"
Cohesion: 0.09
Nodes (34): AdsPage(), Campaign, CampaignForm(), days(), dayShift(), demoList, demoStats, Draft (+26 more)

### Community 7 - "app/src/Premium.tsx"
Cohesion: 0.12
Nodes (27): isPremium(), loadPlans(), MySub, mySubscription(), Plan, TEXTS, day(), DEMO_PLANS (+19 more)

### Community 8 - "ads.ts"
Cohesion: 0.10
Nodes (24): AdMobCard(), admobOn(), startAdMob(), adHit(), ADMOB, ADS, DEMO, Ev (+16 more)

### Community 9 - "Brand.tsx"
Cohesion: 0.07
Nodes (43): Ab, AbTab(), abVerdict(), Brand, BrandPage(), COLORS, DAYS, FONT_CSS (+35 more)

### Community 10 - "flash.ts"
Cohesion: 0.14
Nodes (17): setRubricHints(), cfg, snapshot(), dedupe(), key(), Raw, url(), alerts() (+9 more)

### Community 11 - "ref_react_native"
Cohesion: 0.15
Nodes (9): fetchPicks(), legalText(), rpc(), flush(), loadMyEdition(), queue, resetTaste(), setCollect() (+1 more)

### Community 12 - "Feed.tsx"
Cohesion: 0.15
Nodes (27): Signal, flashTime(), Background(), blurred(), CardContent(), ColumnStack(), EmojiPicker(), FactRow() (+19 more)

### Community 13 - "Algo.tsx"
Cohesion: 0.10
Nodes (20): AlgoConf, AlgoPage(), DEFAULTS, demoReader, demoStats, demoWords, Keyword, ok() (+12 more)

### Community 14 - "ShareCard.tsx"
Cohesion: 0.15
Nodes (15): SHARE, buildColumns(), rubricOf(), Job, plain(), Result, ShareCardHost(), ShareCardView() (+7 more)

### Community 15 - "run.ts"
Cohesion: 0.16
Nodes (19): cardText(), cost(), doubtIssue(), minorIssue(), model(), Story, usage, Journal (+11 more)

### Community 16 - "account.ts"
Cohesion: 0.08
Nodes (58): Account(), ago(), api(), auth(), back(), blockAuthor(), blockedCount(), catchReferral() (+50 more)

### Community 17 - "iphone-gratuit.js"
Cohesion: 0.25
Nodes (4): app, { execSync }, fs, original

### Community 18 - "0024_sujets_suivis.sql"
Cohesion: 0.12
Nodes (27): flashes_published, flashes_touch, public.flashes, public.algo_keywords, public.find_topics(), algo_keywords_retag_flashes, flashes_tag, public.drop_push() (+19 more)

### Community 19 - "edition.ts"
Cohesion: 0.10
Nodes (23): Pick, AB, EMOJIS, PHOTOS, RUBRIC_LIST, RUBRICS, BASE, DEMO_BADGES (+15 more)

### Community 20 - "admin/src/Badges.tsx"
Cohesion: 0.11
Nodes (17): Badge, BadgeRow(), BadgesPage(), Conf, CONF, ConfPanel(), demo, demoHolders (+9 more)

### Community 21 - "Essayer TITRE en vrai (environ 15 minutes)"
Cohesion: 0.10
Nodes (17): Algorithme « Mon édition » (sans IA), Ce qui reste ouvert, Dernière minute, En local, Moteur de contenu TITRE, Sujets suivis, À brancher (une fois), 1. Supabase : créer la base et noter 3 valeurs (5 min) (+9 more)

### Community 22 - "Topics.tsx"
Cohesion: 0.09
Nodes (43): deviceId(), FLASHES, feel(), Legal(), Onboarding(), PastDays(), QuotaWheel(), Row() (+35 more)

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
Cohesion: 0.16
Nodes (12): sb, Admin, Conf, CONF, ConfPanel(), date(), demo, Recent (+4 more)

### Community 30 - "public.profiles"
Cohesion: 0.11
Nodes (31): public.profiles, public.admin_audit(), public.suspend_user(), promo_attempts_user, public.admin_grant_premium(), public.admin_revoke_premium(), public.admin_sub_events(), public.admin_subscribers() (+23 more)

### Community 31 - "collect.ts"
Cohesion: 0.19
Nodes (14): collect(), collectAll(), CollectResult, slug(), Source, arr(), clean(), FeedItem (+6 more)

### Community 32 - "À faire une fois (environ 1 heure, hors délais de validation Apple et Google)"
Cohesion: 0.22
Nodes (8): 1. Les stores, 2. RevenueCat (gratuit jusqu'à 2 500 $ de revenus par mois), 3. Le webhook (RevenueCat prévient la base), 4. L'app, Bon à savoir, Ce qui est déjà fait dans le code, TITRE Premium : mettre en route les abonnements, À faire une fois (environ 1 heure, hors délais de validation Apple et Google)

### Community 33 - "public.audit_log"
Cohesion: 0.07
Nodes (26): articles_audit, audit_log_at, comments_audit, flashes_audit, profiles_audit, public.audit(), public.audit_log, public.dashboard() (+18 more)

### Community 34 - "Sheets.tsx"
Cohesion: 0.15
Nodes (24): BadgeIcons(), BadgeList(), BadgeToast(), pseudoColor(), ReaderCardView(), s, SavedTime(), Spark() (+16 more)

### Community 35 - "Back office TITRE"
Cohesion: 0.33
Nodes (5): Back office TITRE, Ce qu'on y fait, En local, Mettre en ligne (gratuit, GitHub Pages), Premier accès

### Community 36 - "TITRE : essayer l'app sur iPhone"
Cohesion: 0.22
Nodes (8): Ce qu'il faut, La vraie app sur iPhone sans payer (7 jours), La vraie app sur iPhone sans payer et sans Mac (7 jours), Lancer (5 minutes la première fois), Le widget « Titre du jour » (écran d'accueil), Pubs Google AdMob (remplissage), TITRE : essayer l'app sur iPhone, À essayer

### Community 38 - "selectStories"
Cohesion: 0.29
Nodes (14): api(), EFFORT(), from(), judgeComments(), lightModel(), reviewText(), selectFlashes(), selectStories() (+6 more)

### Community 44 - "Invite.tsx"
Cohesion: 0.24
Nodes (16): currentMe(), myReferral(), Referral, referralLink(), fill(), Gift, GiftCta(), GiftNote() (+8 more)

### Community 45 - "public.ad_campaigns"
Cohesion: 0.18
Nodes (15): public.ad_campaigns, public.ad_hit(), public.ad_stats, public.live_ads(), ad_impressions_at, ad_impressions_campaign, ad_impressions_device, ad_impressions_ip (+7 more)

### Community 46 - "auth.users"
Cohesion: 0.12
Nodes (32): public.comment_votes, public.comments, public.reports, comments_guard, profiles_pseudo_lower, public.article_comments(), public.auto_hide_reported(), public.guard_comment() (+24 more)

### Community 47 - "public"
Cohesion: 0.09
Nodes (27): public.setting_json(), public.setting_int(), profiles_created, public.badge_holders(), public.badges, public.badges_of(), public.grant_badge(), public.reader_card() (+19 more)

### Community 48 - "q"
Cohesion: 0.24
Nodes (7): Alert, sendTopicAlerts(), pool, q(), Light, DIR, migrate()

### Community 51 - "0002_roles.sql"
Cohesion: 0.47
Nodes (5): on_auth_user_created, profiles_guard, public.guard_profile(), public.handle_new_user(), public.is_admin()

### Community 52 - "Screens.tsx"
Cohesion: 0.08
Nodes (36): Boot(), accountsOn, isoDay(), Bravo(), daysTxt(), Dot(), DRAWER, End() (+28 more)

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
Nodes (7): public.profile_reports, public.report_profile(), keep_setting_history, public.health(), public.keep_setting_history(), public.setting_history, public.setting_history_list()

### Community 68 - "app/App.tsx"
Cohesion: 0.07
Nodes (45): AccountAsk, App(), appScreen(), editionSig(), framed(), Main(), Overlay, Phase (+37 more)

### Community 70 - "public.engine_status"
Cohesion: 0.10
Nodes (20): public.raw_items, public.sources, raw_items_published, engine_runs_started, public.engine_runs, public.purge_raw_items(), public.source_stats(), raw_items_when (+12 more)

### Community 72 - "0010_lecteurs.sql"
Cohesion: 0.16
Nodes (12): comments_mode_guard, public.app_config(), public.app_messages, public.article_emoji_stats, public.article_emojis, public.guard_comments_mode(), public.set_setting(), article_emojis_article (+4 more)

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

### Community 79 - "public.app_settings"
Cohesion: 0.07
Nodes (25): public.admin_settings(), public.app_settings, public.handle_new_user(), public.needs_admin(), public.set_setting(), public.set_setting(), public.set_setting(), public.has_insult() (+17 more)

## Knowledge Gaps
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Api` connect `Api` to `src/App.tsx`, `data.ts`, `admin/src/Premium.tsx`, `Ads.tsx`, `Brand.tsx`, `Algo.tsx`, `account.ts`, `admin/src/Badges.tsx`, `Referral.tsx`, `Follow.tsx`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `public.articles` be split into smaller, more focused modules?**
  _Cohesion score 0.09840425531914894 - nodes in this community are weakly interconnected._
- **Why does `auth.users` connect `auth.users` to `public.articles`, `public.audit_log`, `public.health`, `public.engine_status`, `0010_lecteurs.sql`, `public.ad_campaigns`, `public.app_settings`, `public`, `0024_sujets_suivis.sql`, `0002_roles.sql`, `public.profiles`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `src/App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06128364389233954 - nodes in this community are weakly interconnected._
- **Why does `public.app_settings` connect `public.app_settings` to `public.articles`, `public.audit_log`, `public.health`, `public.engine_status`, `0010_lecteurs.sql`, `auth.users`, `public`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `data.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04038630377524144 - nodes in this community are weakly interconnected._
- **Should `Api` be split into smaller, more focused modules?**
  _Cohesion score 0.031746031746031744 - nodes in this community are weakly interconnected._