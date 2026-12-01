# Graph Report - AppRun  (2026-12-01)

## Corpus Check
- 140 files · ~159,972 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 4, .xml 4, .example 3)

## Summary
- 1482 nodes · 3560 edges · 78 communities (54 shown, 24 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c6af671d`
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
- Premium
- app/App.tsx
- Brand.tsx
- flash.ts
- Main
- Feed.tsx
- Algo.tsx
- app/src/Premium.tsx
- run.ts
- UserError
- iphone-gratuit.js
- guard.ts
- ads.ts
- admin/src/Badges.tsx
- Essayer TITRE en vrai (environ 15 minutes)
- Topics.tsx
- pexels.ts
- src/mail.ts
- Règles pour Claude sur TITRE
- app/src/Badges.tsx
- headline.ts
- Follow.tsx
- anon
- collect.ts
- À faire une fois (environ 1 heure, hors délais de validation Apple et Google)
- public.app_settings
- admob.native.tsx
- Back office TITRE
- TITRE : essayer l'app sur iPhone
- public.flashes
- setup-sql.sh
- run-local.sh
- account.ts
- public.ad_campaigns
- public.dashboard
- 0022_reconnaissance.sql
- q
- algo.ts
- src/tdm.ts
- Screens.tsx
- brand.ts
- algo.sql
- follow.sql
- Account
- Passer sur un serveur à soi (plus tard)
- public.profiles
- cron.sh
- Referral.tsx
- ShareCard.tsx
- feel.ts
- public.comments
- Cost.tsx
- public.dispatch_workflow
- 0010_lecteurs.sql

## God Nodes (most connected - your core abstractions)
1. `Main()` - 79 edges
2. `Api` - 72 edges
3. `public.profiles` - 67 edges
4. `public.articles` - 52 edges
5. `public.comments` - 41 edges
6. `auth.users` - 40 edges
7. `feel()` - 33 edges
8. `public.app_settings` - 30 edges
9. `App()` - 25 edges
10. `Account()` - 24 edges

## Surprising Connections (you probably didn't know these)
- `public.handle_new_user()` --writes_to--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0005_settings.sql → backend/supabase/migrations/0001_init.sql
- `public.needs_admin()` --reads_from--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0005_settings.sql → backend/supabase/migrations/0001_init.sql
- `profiles_pseudo_lower` --indexes--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0006_community.sql → backend/supabase/migrations/0001_init.sql
- `public.pseudo_free()` --reads_from--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0006_community.sql → backend/supabase/migrations/0001_init.sql
- `profiles_created` --indexes--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0022_reconnaissance.sql → backend/supabase/migrations/0001_init.sql

## Import Cycles
- 2-file cycle: `admin/src/data.ts -> admin/src/demo.ts -> admin/src/data.ts`

## Communities (78 total, 24 thin omitted)

### Community 0 - "public.articles"
Cohesion: 0.05
Nodes (68): articles_edition, articles_touch, comments_article, public.article_stats, public.articles, public.editions, public.is_staff(), public.raw_items (+60 more)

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
Cohesion: 0.08
Nodes (46): api(), CardSchema, checkCard(), checkFlash(), clamp(), cleanFacts(), cleanStories(), EFFORT() (+38 more)

### Community 6 - "Ads.tsx"
Cohesion: 0.09
Nodes (34): AdsPage(), Campaign, CampaignForm(), days(), dayShift(), demoList, demoStats, Draft (+26 more)

### Community 7 - "Premium"
Cohesion: 0.14
Nodes (19): isPremium(), loadPlans(), mySubscription(), day(), euros(), Line(), Premium(), productOf() (+11 more)

### Community 8 - "app/App.tsx"
Cohesion: 0.06
Nodes (53): AccountAsk, App(), appScreen(), framed(), Overlay, Phase, tallest, useFrame() (+45 more)

### Community 9 - "Brand.tsx"
Cohesion: 0.08
Nodes (39): Brand, BrandPage(), COLORS, DAYS, FONT_CSS, FONTS, FORMATS, HOURS (+31 more)

### Community 10 - "flash.ts"
Cohesion: 0.14
Nodes (19): cost(), model(), usage, cfg, snapshot(), alerts(), args, AUTO (+11 more)

### Community 11 - "Main"
Cohesion: 0.15
Nodes (19): editionSig(), Main(), pickDevice(), pickSaved(), api(), blockAuthor(), currentMe(), deleteComment() (+11 more)

### Community 12 - "Feed.tsx"
Cohesion: 0.11
Nodes (41): AdMobCard(), flashTime(), rubricOf(), summaryOf(), Background(), CardContent(), ColumnStack(), EmojiPicker() (+33 more)

### Community 13 - "Algo.tsx"
Cohesion: 0.10
Nodes (20): AlgoConf, AlgoPage(), DEFAULTS, demoReader, demoStats, demoWords, Keyword, ok() (+12 more)

### Community 14 - "app/src/Premium.tsx"
Cohesion: 0.08
Nodes (34): Boot(), DRAWER, Mode, myReferral(), referralLink(), styles, BRAND, Invite() (+26 more)

### Community 15 - "run.ts"
Cohesion: 0.16
Nodes (18): cardText(), cleanAngles(), doubtIssue(), minorIssue(), setRubricHints(), Story, dedupe(), key() (+10 more)

### Community 16 - "UserError"
Cohesion: 0.22
Nodes (15): catchReferral(), claimReferral(), cleanCode(), loadMe(), pendingReferral(), ping(), redeemCode(), reloadMe() (+7 more)

### Community 17 - "iphone-gratuit.js"
Cohesion: 0.25
Nodes (4): app, { execSync }, fs, original

### Community 18 - "guard.ts"
Cohesion: 0.13
Nodes (13): AiStopped, budget, CardOut, Item, budget27, clean, invented, items (+5 more)

### Community 19 - "ads.ts"
Cohesion: 0.12
Nodes (21): admobOn(), adHit(), ADMOB, ADS, DEMO, Ev, flush(), key() (+13 more)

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

### Community 27 - "app/src/Badges.tsx"
Cohesion: 0.33
Nodes (10): BadgeIcons(), BadgeList(), BadgeToast(), pseudoColor(), ReaderCardView(), s, SavedTime(), Spark() (+2 more)

### Community 28 - "headline.ts"
Cohesion: 0.18
Nodes (6): RUBRICS, syncWidget(), WidgetProps, widget, widget, pushWidget()

### Community 29 - "Follow.tsx"
Cohesion: 0.14
Nodes (11): api, sb, DEFAULTS, demoStats, fmt(), FollowConf, FollowPage(), ok() (+3 more)

### Community 30 - "anon"
Cohesion: 0.12
Nodes (30): public.set_banned(), promo_attempts_user, public.admin_grant_premium(), public.admin_revoke_premium(), public.admin_sub_events(), public.admin_subscribers(), public.apply_store_event(), public.expire_premium() (+22 more)

### Community 31 - "collect.ts"
Cohesion: 0.18
Nodes (14): collect(), collectAll(), CollectResult, slug(), Source, arr(), clean(), FeedItem (+6 more)

### Community 32 - "À faire une fois (environ 1 heure, hors délais de validation Apple et Google)"
Cohesion: 0.22
Nodes (8): 1. Les stores, 2. RevenueCat (gratuit jusqu'à 2 500 $ de revenus par mois), 3. Le webhook (RevenueCat prévient la base), 4. L'app, Bon à savoir, Ce qui est déjà fait dans le code, TITRE Premium : mettre en route les abonnements, À faire une fois (environ 1 heure, hors délais de validation Apple et Google)

### Community 33 - "public.app_settings"
Cohesion: 0.07
Nodes (32): public.admin_settings(), public.app_settings, public.handle_new_user(), public.needs_admin(), public.set_setting(), public.set_setting(), public.set_setting(), articles_audit (+24 more)

### Community 34 - "admob.native.tsx"
Cohesion: 0.60
Nodes (5): AdMobCard(), admobOn(), M, startAdMob(), unit()

### Community 35 - "Back office TITRE"
Cohesion: 0.33
Nodes (5): Back office TITRE, Ce qu'on y fait, En local, Mettre en ligne (gratuit, GitHub Pages), Premier accès

### Community 36 - "TITRE : essayer l'app sur iPhone"
Cohesion: 0.22
Nodes (8): Ce qu'il faut, La vraie app sur iPhone sans payer (7 jours), La vraie app sur iPhone sans payer et sans Mac (7 jours), Lancer (5 minutes la première fois), Le widget « Titre du jour » (écran d'accueil), Pubs Google AdMob (remplissage), TITRE : essayer l'app sur iPhone, À essayer

### Community 38 - "public.flashes"
Cohesion: 0.17
Nodes (11): flashes_published, flashes_touch, public.flashes, engine_runs_started, public.engine_runs, public.ai_spend(), public.engine_status(), flashes_run (+3 more)

### Community 44 - "account.ts"
Cohesion: 0.14
Nodes (14): accountsOn, ago(), colorOf(), COLORS, LinkEvent, loadComments(), Me, MySub (+6 more)

### Community 45 - "public.ad_campaigns"
Cohesion: 0.18
Nodes (15): public.ad_campaigns, public.ad_hit(), public.ad_stats, public.live_ads(), ad_impressions_at, ad_impressions_campaign, ad_impressions_device, ad_impressions_ip (+7 more)

### Community 47 - "0022_reconnaissance.sql"
Cohesion: 0.10
Nodes (23): profiles_created, public.app_config(), public.badge_holders(), public.badges, public.badges_of(), public.grant_badge(), public.track(), public.user_badges (+15 more)

### Community 48 - "q"
Cohesion: 0.30
Nodes (6): Alert, sendTopicAlerts(), pool, q(), DIR, migrate()

### Community 49 - "algo.ts"
Cohesion: 0.21
Nodes (13): fetchPicks(), deviceId(), isLive(), rpc(), flush(), loadMyEdition(), Pick, queue (+5 more)

### Community 51 - "src/tdm.ts"
Cohesion: 0.43
Nodes (6): AI_BOTS, aiBotsBlocked(), aiRefusal(), get(), tdmReserved(), b

### Community 52 - "Screens.tsx"
Cohesion: 0.11
Nodes (38): legalText(), cap(), dayLabel(), fmt(), isoDay(), shortDay(), todayLabel(), tomorrowLabel() (+30 more)

### Community 53 - "brand.ts"
Cohesion: 0.11
Nodes (26): getLocal(), setLocal(), restore(), apply(), applyRules(), applyShare(), bootBrand(), Config (+18 more)

### Community 62 - "Account"
Cohesion: 0.16
Nodes (17): Account(), auth(), back(), blockedCount(), deleteAccount(), emit(), Field(), french() (+9 more)

### Community 63 - "Passer sur un serveur à soi (plus tard)"
Cohesion: 0.25
Nodes (7): Ce qui est déjà prêt, Ce qui ne marchera plus pareil, Ce qui restera lié (et pourquoi), Coûts estimés par mois (ordre de grandeur, prix à vérifier le jour venu), Le serveur visé, Passer sur un serveur à soi (plus tard), Étapes, le jour venu

### Community 64 - "public.profiles"
Cohesion: 0.10
Nodes (26): public.profiles, on_auth_user_created, profiles_guard, public.guard_profile(), public.handle_new_user(), public.is_admin(), public.is_moderator(), comments_auto_suspend (+18 more)

### Community 68 - "Referral.tsx"
Cohesion: 0.18
Nodes (11): Admin, Conf, CONF, ConfPanel(), date(), demo, Recent, ReferralPage() (+3 more)

### Community 70 - "ShareCard.tsx"
Cohesion: 0.20
Nodes (12): SHARE, Job, plain(), Result, ShareCardHost(), ShareCardView(), shareLink(), shareOnWeb() (+4 more)

### Community 73 - "feel.ts"
Cohesion: 0.25
Nodes (5): Haptic, players, prefs, Sound, SOURCES

### Community 75 - "public.comments"
Cohesion: 0.11
Nodes (32): public.comment_votes, public.comments, public.reports, comments_guard, profiles_pseudo_lower, public.article_comments(), public.auto_hide_reported(), public.guard_comment() (+24 more)

### Community 76 - "Cost.tsx"
Cohesion: 0.31
Nodes (8): CostEstimate(), EFFORT, estimate(), eur(), fit(), Parts, PRICE, SpendDay

### Community 78 - "public.dispatch_workflow"
Cohesion: 0.38
Nodes (3): public.dispatch_log, public.dispatch_status(), public.dispatch_workflow()

### Community 79 - "0010_lecteurs.sql"
Cohesion: 0.28
Nodes (8): comments_mode_guard, public.app_config(), public.app_messages, public.article_emoji_stats, public.article_emojis, public.guard_comments_mode(), public.set_setting(), article_emojis_article

## Knowledge Gaps
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Api` connect `Api` to `src/App.tsx`, `data.ts`, `admin/src/Premium.tsx`, `Referral.tsx`, `Ads.tsx`, `Brand.tsx`, `Algo.tsx`, `admin/src/Badges.tsx`, `Follow.tsx`, `Account`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `public.articles` be split into smaller, more focused modules?**
  _Cohesion score 0.052125100240577385 - nodes in this community are weakly interconnected._
- **Why does `feel()` connect `Feed.tsx` to `Premium`, `app/App.tsx`, `feel.ts`, `Main`, `app/src/Premium.tsx`, `Screens.tsx`, `Topics.tsx`, `Account`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `src/App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06321334503950835 - nodes in this community are weakly interconnected._
- **Why does `auth.users` connect `public.comments` to `public.articles`, `public.app_settings`, `public.profiles`, `public.flashes`, `public.ad_campaigns`, `0010_lecteurs.sql`, `0022_reconnaissance.sql`, `anon`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `data.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04265873015873016 - nodes in this community are weakly interconnected._
- **Should `Api` be split into smaller, more focused modules?**
  _Cohesion score 0.03389830508474576 - nodes in this community are weakly interconnected._