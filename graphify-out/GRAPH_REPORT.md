# Graph Report - AppRun  (2026-12-01)

## Corpus Check
- 139 files · ~159,288 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 4, .xml 4, .example 3)

## Summary
- 1478 nodes · 3545 edges · 81 communities (56 shown, 25 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c93dc340`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- 0024_sujets_suivis.sql
- src/App.tsx
- data.ts
- Api
- admin/src/Premium.tsx
- ai.ts
- Ads.tsx
- app/src/Premium.tsx
- edition.ts
- Brand.tsx
- auth.users
- account.ts
- Feed.tsx
- Algo.tsx
- Screens.tsx
- run.ts
- Invite.tsx
- iphone-gratuit.js
- guard.ts
- ads.ts
- admin/src/Badges.tsx
- Essayer TITRE en vrai (environ 15 minutes)
- Topics.tsx
- pexels.ts
- src/mail.ts
- Règles pour Claude sur TITRE
- Sheets.tsx
- headline.ts
- Referral.tsx
- anon
- rss.ts
- À faire une fois (environ 1 heure, hors délais de validation Apple et Google)
- public.app_settings
- admob.native.tsx
- Back office TITRE
- TITRE : essayer l'app sur iPhone
- public
- setup-sql.sh
- run-local.sh
- 0015_algorithme.sql
- public.ad_campaigns
- public.dashboard
- 0023_parrainage.sql
- q
- deviceId
- src/tdm.ts
- dates.ts
- brand.ts
- algo.sql
- follow.sql
- Account.tsx
- Passer sur un serveur à soi (plus tard)
- public.profiles
- cron.sh
- 0009_moderation_gestion.sql
- ShareCard.tsx
- public.compose_edition
- app/App.tsx
- 0001_init.sql
- public.articles
- Cost.tsx
- 0022_reconnaissance.sql
- public.dispatch_workflow
- 0010_lecteurs.sql

## God Nodes (most connected - your core abstractions)
1. `Main()` - 79 edges
2. `Api` - 72 edges
3. `public.profiles` - 65 edges
4. `public.articles` - 50 edges
5. `auth.users` - 40 edges
6. `public.comments` - 38 edges
7. `feel()` - 33 edges
8. `public.app_settings` - 30 edges
9. `App()` - 25 edges
10. `Account()` - 24 edges

## Surprising Connections (you probably didn't know these)
- `releaseY()` --calls--> `feel()`  [EXTRACTED]
  app/src/Feed.tsx → app/src/feel.ts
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

## Communities (81 total, 25 thin omitted)

### Community 0 - "0024_sujets_suivis.sql"
Cohesion: 0.11
Nodes (28): flashes_published, flashes_touch, public.flashes, public.algo_keywords, public.find_topics(), algo_keywords_retag_flashes, flashes_tag, public.drop_push() (+20 more)

### Community 1 - "src/App.tsx"
Cohesion: 0.06
Nodes (59): ReaderTaste(), ADMIN_ONLY, ago(), AI_TABS, AIPage(), AITab, allowed(), App() (+51 more)

### Community 2 - "data.ts"
Cohesion: 0.04
Nodes (59): AppMessage, Article, Audience, AUDIENCES, AuditEntry, Comment, Dashboard, Edition (+51 more)

### Community 4 - "admin/src/Premium.tsx"
Cohesion: 0.08
Nodes (31): Codes(), FILTERS, live(), ok(), Period, PERIOD, Plan, PremiumApi (+23 more)

### Community 5 - "ai.ts"
Cohesion: 0.09
Nodes (39): api(), CardSchema, clamp(), cleanStories(), cost(), EFFORT(), Flashes, FlashOut (+31 more)

### Community 6 - "Ads.tsx"
Cohesion: 0.09
Nodes (34): AdsPage(), Campaign, CampaignForm(), days(), dayShift(), demoList, demoStats, Draft (+26 more)

### Community 7 - "app/src/Premium.tsx"
Cohesion: 0.12
Nodes (26): isPremium(), loadPlans(), MySub, mySubscription(), Plan, day(), DEMO_PLANS, DRAWER (+18 more)

### Community 8 - "edition.ts"
Cohesion: 0.08
Nodes (36): EMOJIS, FLASHES, PHOTOS, RUBRIC_LIST, BASE, DEMO_BADGES, DEMO_READS, demoCard() (+28 more)

### Community 9 - "Brand.tsx"
Cohesion: 0.08
Nodes (39): Brand, BrandPage(), COLORS, DAYS, FONT_CSS, FONTS, FORMATS, HOURS (+31 more)

### Community 10 - "auth.users"
Cohesion: 0.14
Nodes (16): public.reports, public.admin_users(), public.visits, comments_auto_suspend, comments_muted, public.admin_user_detail(), public.admin_user_export(), public.admin_users() (+8 more)

### Community 11 - "account.ts"
Cohesion: 0.12
Nodes (30): Main(), ago(), api(), blockAuthor(), colorOf(), COLORS, currentMe(), deleteComment() (+22 more)

### Community 12 - "Feed.tsx"
Cohesion: 0.12
Nodes (30): AdMobCard(), startAdMob(), flashTime(), Background(), CardContent(), ColumnStack(), EmojiPicker(), FactRow() (+22 more)

### Community 13 - "Algo.tsx"
Cohesion: 0.10
Nodes (20): AlgoConf, AlgoPage(), DEFAULTS, demoReader, demoStats, demoWords, Keyword, ok() (+12 more)

### Community 14 - "Screens.tsx"
Cohesion: 0.08
Nodes (34): Boot(), accountsOn, BadgeToast(), s, SavedTime(), Spark(), RECOG, savedLabel() (+26 more)

### Community 15 - "run.ts"
Cohesion: 0.11
Nodes (35): cardText(), cleanAngles(), doubtIssue(), minorIssue(), model(), setRubricHints(), Story, usage (+27 more)

### Community 16 - "Invite.tsx"
Cohesion: 0.21
Nodes (13): catchReferral(), claimReferral(), cleanCode(), myReferral(), Referral, referralLink(), Invite(), plural() (+5 more)

### Community 17 - "iphone-gratuit.js"
Cohesion: 0.25
Nodes (4): app, { execSync }, fs, original

### Community 18 - "guard.ts"
Cohesion: 0.10
Nodes (21): AiStopped, budget, CardOut, checkCard(), checkFlash(), cleanFacts(), guardText(), Item (+13 more)

### Community 19 - "ads.ts"
Cohesion: 0.11
Nodes (23): admobOn(), adHit(), ADMOB, ADS, DEMO, Ev, flush(), key() (+15 more)

### Community 20 - "admin/src/Badges.tsx"
Cohesion: 0.11
Nodes (17): Badge, BadgeRow(), BadgesPage(), Conf, CONF, ConfPanel(), demo, demoHolders (+9 more)

### Community 21 - "Essayer TITRE en vrai (environ 15 minutes)"
Cohesion: 0.10
Nodes (17): Algorithme « Mon édition » (sans IA), Ce qui reste ouvert, Dernière minute, En local, Moteur de contenu TITRE, Sujets suivis, À brancher (une fois), 1. Supabase : créer la base et noter 3 valeurs (5 min) (+9 more)

### Community 22 - "Topics.tsx"
Cohesion: 0.11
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

### Community 27 - "Sheets.tsx"
Cohesion: 0.17
Nodes (19): BadgeIcons(), BadgeList(), pseudoColor(), ReaderCardView(), summaryOf(), ReactBtn(), shares(), Spark() (+11 more)

### Community 28 - "headline.ts"
Cohesion: 0.17
Nodes (7): BRAND, RUBRICS, syncWidget(), WidgetProps, widget, widget, pushWidget()

### Community 29 - "Referral.tsx"
Cohesion: 0.08
Nodes (22): api, sb, DEFAULTS, demoStats, fmt(), FollowConf, FollowPage(), ok() (+14 more)

### Community 30 - "anon"
Cohesion: 0.12
Nodes (27): promo_attempts_user, public.admin_grant_premium(), public.admin_revoke_premium(), public.admin_sub_events(), public.admin_subscribers(), public.apply_store_event(), public.expire_premium(), public.give_days() (+19 more)

### Community 31 - "rss.ts"
Cohesion: 0.29
Nodes (8): arr(), clean(), FeedItem, Fetched, parseFeed(), parser, text(), toDate()

### Community 32 - "À faire une fois (environ 1 heure, hors délais de validation Apple et Google)"
Cohesion: 0.22
Nodes (8): 1. Les stores, 2. RevenueCat (gratuit jusqu'à 2 500 $ de revenus par mois), 3. Le webhook (RevenueCat prévient la base), 4. L'app, Bon à savoir, Ce qui est déjà fait dans le code, TITRE Premium : mettre en route les abonnements, À faire une fois (environ 1 heure, hors délais de validation Apple et Google)

### Community 33 - "public.app_settings"
Cohesion: 0.08
Nodes (25): public.admin_settings(), public.app_settings, public.handle_new_user(), public.needs_admin(), public.set_setting(), public.set_setting(), public.set_setting(), public.has_insult() (+17 more)

### Community 34 - "admob.native.tsx"
Cohesion: 0.48
Nodes (6): AdMobCard(), admobOn(), M, startAdMob(), unit(), RULES

### Community 35 - "Back office TITRE"
Cohesion: 0.33
Nodes (5): Back office TITRE, Ce qu'on y fait, En local, Mettre en ligne (gratuit, GitHub Pages), Premier accès

### Community 36 - "TITRE : essayer l'app sur iPhone"
Cohesion: 0.22
Nodes (8): Ce qu'il faut, La vraie app sur iPhone sans payer (7 jours), La vraie app sur iPhone sans payer et sans Mac (7 jours), Lancer (5 minutes la première fois), Le widget « Titre du jour » (écran d'accueil), Pubs Google AdMob (remplissage), TITRE : essayer l'app sur iPhone, À essayer

### Community 38 - "public"
Cohesion: 0.27
Nodes (7): engine_runs_started, public.engine_runs, public.set_banned(), public.ai_spend(), public.ai_spend_history(), public.engine_status(), public.unpublish_run()

### Community 44 - "0015_algorithme.sql"
Cohesion: 0.15
Nodes (21): public.editions, algo_keywords_retag, articles_topics, _cand, public.admin_reader_algo(), public.algo_stats(), public.article_topics, public.compose_edition() (+13 more)

### Community 45 - "public.ad_campaigns"
Cohesion: 0.18
Nodes (15): public.ad_campaigns, public.ad_hit(), public.ad_stats, public.live_ads(), ad_impressions_at, ad_impressions_campaign, ad_impressions_device, ad_impressions_ip (+7 more)

### Community 47 - "0023_parrainage.sql"
Cohesion: 0.15
Nodes (12): on_auth_user_referral, public.check_referral(), public.claim_referral(), public.link_referral(), public.my_referral(), public.referral_admin(), public.referral_codes, public.referral_from_signup() (+4 more)

### Community 48 - "q"
Cohesion: 0.14
Nodes (13): collect(), collectAll(), CollectResult, slug(), Source, cfg, pool, q() (+5 more)

### Community 49 - "deviceId"
Cohesion: 0.27
Nodes (10): fetchPicks(), deviceId(), legalText(), ping(), rpc(), flush(), loadMyEdition(), resetTaste() (+2 more)

### Community 51 - "src/tdm.ts"
Cohesion: 0.43
Nodes (6): AI_BOTS, aiBotsBlocked(), aiRefusal(), get(), tdmReserved(), b

### Community 52 - "dates.ts"
Cohesion: 0.22
Nodes (16): cap(), dayLabel(), fmt(), isoDay(), shortDay(), todayLabel(), tomorrowLabel(), yearLabel() (+8 more)

### Community 53 - "brand.ts"
Cohesion: 0.10
Nodes (30): getLocal(), setLocal(), apply(), applyRules(), applyShare(), bootBrand(), Config, DEF (+22 more)

### Community 62 - "Account.tsx"
Cohesion: 0.15
Nodes (29): Account(), auth(), back(), blockedCount(), deleteAccount(), DRAWER, emit(), Field() (+21 more)

### Community 63 - "Passer sur un serveur à soi (plus tard)"
Cohesion: 0.25
Nodes (7): Ce qui est déjà prêt, Ce qui ne marchera plus pareil, Ce qui restera lié (et pourquoi), Coûts estimés par mois (ordre de grandeur, prix à vérifier le jour venu), Le serveur visé, Passer sur un serveur à soi (plus tard), Étapes, le jour venu

### Community 64 - "public.profiles"
Cohesion: 0.14
Nodes (18): public.profiles, on_auth_user_created, profiles_guard, public.guard_profile(), public.handle_new_user(), public.is_admin(), profiles_created, public.profile_reports (+10 more)

### Community 68 - "0009_moderation_gestion.sql"
Cohesion: 0.18
Nodes (12): articles_audit, audit_log_at, comments_audit, flashes_audit, profiles_audit, public.admin_audit(), public.audit(), public.audit_log (+4 more)

### Community 70 - "ShareCard.tsx"
Cohesion: 0.16
Nodes (14): SHARE, buildColumns(), rubricOf(), Job, plain(), Result, ShareCardHost(), ShareCardView() (+6 more)

### Community 73 - "app/App.tsx"
Cohesion: 0.08
Nodes (25): AccountAsk, App(), appScreen(), editionSig(), framed(), Overlay, Phase, pickDevice() (+17 more)

### Community 74 - "0001_init.sql"
Cohesion: 0.24
Nodes (11): articles_edition, articles_touch, public.is_staff(), public.raw_items, public.rubrics, public.sources, public.touch_updated_at(), raw_items_published (+3 more)

### Community 75 - "public.articles"
Cohesion: 0.09
Nodes (32): comments_article, public.article_stats, public.articles, public.comment_votes, public.comments, public.reactions, comments_guard, profiles_pseudo_lower (+24 more)

### Community 76 - "Cost.tsx"
Cohesion: 0.31
Nodes (8): CostEstimate(), EFFORT, estimate(), eur(), fit(), Parts, PRICE, SpendDay

### Community 77 - "0022_reconnaissance.sql"
Cohesion: 0.30
Nodes (10): public.badge_holders(), public.badges, public.badges_of(), public.grant_badge(), public.reader_card(), public.track(), public.user_badges, public.user_reads (+2 more)

### Community 78 - "public.dispatch_workflow"
Cohesion: 0.28
Nodes (4): public.dispatch_log, public.dispatch_status(), public.dispatch_workflow(), public.launch_engine()

### Community 79 - "0010_lecteurs.sql"
Cohesion: 0.40
Nodes (5): comments_mode_guard, public.app_config(), public.app_messages, public.guard_comments_mode(), public.set_setting()

## Knowledge Gaps
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Api` connect `Api` to `src/App.tsx`, `data.ts`, `admin/src/Premium.tsx`, `Ads.tsx`, `Brand.tsx`, `Algo.tsx`, `admin/src/Badges.tsx`, `Referral.tsx`, `Account.tsx`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `0024_sujets_suivis.sql` be split into smaller, more focused modules?**
  _Cohesion score 0.11229946524064172 - nodes in this community are weakly interconnected._
- **Why does `feel()` connect `Screens.tsx` to `app/src/Premium.tsx`, `app/App.tsx`, `account.ts`, `Feed.tsx`, `Invite.tsx`, `dates.ts`, `Topics.tsx`, `Sheets.tsx`, `Account.tsx`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Should `src/App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06321334503950835 - nodes in this community are weakly interconnected._
- **Why does `auth.users` connect `auth.users` to `public.profiles`, `0024_sujets_suivis.sql`, `public.app_settings`, `0009_moderation_gestion.sql`, `public`, `public.articles`, `0015_algorithme.sql`, `public.ad_campaigns`, `0022_reconnaissance.sql`, `0010_lecteurs.sql`, `0023_parrainage.sql`, `anon`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `data.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04265873015873016 - nodes in this community are weakly interconnected._
- **Should `Api` be split into smaller, more focused modules?**
  _Cohesion score 0.03389830508474576 - nodes in this community are weakly interconnected._