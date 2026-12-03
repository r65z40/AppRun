# Graph Report - AppRun  (2026-12-03)

## Corpus Check
- 144 files · ~162,471 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 4, .xml 4, .example 3)

## Summary
- 1505 nodes · 3625 edges · 81 communities (58 shown, 23 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cb1fe82a`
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
- account.ts
- Feed.tsx
- Algo.tsx
- ShareCard.tsx
- run.ts
- Account
- iphone-gratuit.js
- guard.ts
- Sheets.tsx
- admin/src/Badges.tsx
- Essayer TITRE en vrai (environ 15 minutes)
- topics.ts
- pexels.ts
- src/mail.ts
- Règles pour Claude sur TITRE
- dates.ts
- headline.ts
- Referral.tsx
- public
- collect.ts
- À faire une fois (environ 1 heure, hors délais de validation Apple et Google)
- 0009_moderation_gestion.sql
- selectStories
- Back office TITRE
- TITRE : essayer l'app sur iPhone
- 0024_sujets_suivis.sql
- setup-sql.sh
- run-local.sh
- Invite.tsx
- public.ad_campaigns
- auth.users
- 0022_reconnaissance.sql
- q
- app/App.tsx
- 0002_roles.sql
- Screens.tsx
- brand.ts
- algo.sql
- follow.sql
- algo.ts
- Passer sur un serveur à soi (plus tard)
- public.profiles
- cron.sh
- remote.ts
- public.engine_status
- 0010_lecteurs.sql
- admob.native.tsx
- Topics.tsx
- src/tdm.ts
- Cost.tsx
- offline.native.ts
- notify.ts
- public.app_settings

## God Nodes (most connected - your core abstractions)
1. `Main()` - 83 edges
2. `Api` - 72 edges
3. `public.profiles` - 68 edges
4. `public.articles` - 52 edges
5. `public.comments` - 41 edges
6. `auth.users` - 41 edges
7. `feel()` - 34 edges
8. `public.app_settings` - 31 edges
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

## Communities (81 total, 23 thin omitted)

### Community 0 - "public.articles"
Cohesion: 0.08
Nodes (51): articles_edition, articles_touch, comments_article, public.article_stats, public.articles, public.comment_votes, public.comments, public.editions (+43 more)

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
Nodes (30): CardSchema, checkCard(), checkFlash(), clamp(), cleanFacts(), cleanStories(), Flashes, FlashOut (+22 more)

### Community 6 - "Ads.tsx"
Cohesion: 0.09
Nodes (34): AdsPage(), Campaign, CampaignForm(), days(), dayShift(), demoList, demoStats, Draft (+26 more)

### Community 7 - "app/src/Premium.tsx"
Cohesion: 0.12
Nodes (27): isPremium(), loadPlans(), mySubscription(), redeemCode(), reloadMe(), useMe(), day(), DEMO_PLANS (+19 more)

### Community 8 - "ads.ts"
Cohesion: 0.13
Nodes (20): adHit(), ADMOB, ADS, DEMO, Ev, flush(), key(), Kind (+12 more)

### Community 9 - "Brand.tsx"
Cohesion: 0.08
Nodes (39): Brand, BrandPage(), COLORS, DAYS, FONT_CSS, FONTS, FORMATS, HOURS (+31 more)

### Community 10 - "flash.ts"
Cohesion: 0.14
Nodes (19): cost(), model(), usage, cfg, snapshot(), alerts(), args, AUTO (+11 more)

### Community 11 - "account.ts"
Cohesion: 0.11
Nodes (32): Main(), accountsOn, ago(), api(), blockAuthor(), colorOf(), COLORS, deleteComment() (+24 more)

### Community 12 - "Feed.tsx"
Cohesion: 0.14
Nodes (31): AdMobCard(), flashTime(), rubricOf(), Background(), blurred(), CardContent(), ColumnStack(), EmojiPicker() (+23 more)

### Community 13 - "Algo.tsx"
Cohesion: 0.10
Nodes (20): AlgoConf, AlgoPage(), DEFAULTS, demoReader, demoStats, demoWords, Keyword, ok() (+12 more)

### Community 14 - "ShareCard.tsx"
Cohesion: 0.13
Nodes (18): SHARE, Job, plain(), Result, shareArticle(), ShareCardHost(), ShareCardView(), shareLink() (+10 more)

### Community 15 - "run.ts"
Cohesion: 0.14
Nodes (20): cardText(), cleanAngles(), doubtIssue(), minorIssue(), setRubricHints(), Story, Alert, sendTopicAlerts() (+12 more)

### Community 16 - "Account"
Cohesion: 0.15
Nodes (26): Account(), auth(), back(), blockedCount(), catchReferral(), claimReferral(), cleanCode(), deleteAccount() (+18 more)

### Community 17 - "iphone-gratuit.js"
Cohesion: 0.25
Nodes (4): app, { execSync }, fs, original

### Community 18 - "guard.ts"
Cohesion: 0.13
Nodes (13): AiStopped, budget, CardOut, Item, budget27, clean, invented, items (+5 more)

### Community 19 - "Sheets.tsx"
Cohesion: 0.07
Nodes (45): DRAWER, Mode, styles, pickAds(), Pick, BadgeIcons(), BadgeList(), BadgeToast() (+37 more)

### Community 20 - "admin/src/Badges.tsx"
Cohesion: 0.11
Nodes (17): Badge, BadgeRow(), BadgesPage(), Conf, CONF, ConfPanel(), demo, demoHolders (+9 more)

### Community 21 - "Essayer TITRE en vrai (environ 15 minutes)"
Cohesion: 0.10
Nodes (17): Algorithme « Mon édition » (sans IA), Ce qui reste ouvert, Dernière minute, En local, Moteur de contenu TITRE, Sujets suivis, À brancher (une fois), 1. Supabase : créer la base et noter 3 valeurs (5 min) (+9 more)

### Community 22 - "topics.ts"
Cohesion: 0.13
Nodes (19): DEMO_LIST, DEMO_WORDS, demoHas(), demoRead(), demoState(), demoTimeline(), emit(), follow() (+11 more)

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
Nodes (6): RUBRICS, syncWidget(), WidgetProps, widget, widget, pushWidget()

### Community 29 - "Referral.tsx"
Cohesion: 0.08
Nodes (22): api, sb, DEFAULTS, demoStats, fmt(), FollowConf, FollowPage(), ok() (+14 more)

### Community 30 - "public"
Cohesion: 0.09
Nodes (35): public.suspend_user(), promo_attempts_user, public.admin_grant_premium(), public.admin_revoke_premium(), public.admin_sub_events(), public.admin_subscribers(), public.apply_store_event(), public.expire_premium() (+27 more)

### Community 31 - "collect.ts"
Cohesion: 0.18
Nodes (14): collect(), collectAll(), CollectResult, slug(), Source, arr(), clean(), FeedItem (+6 more)

### Community 32 - "À faire une fois (environ 1 heure, hors délais de validation Apple et Google)"
Cohesion: 0.22
Nodes (8): 1. Les stores, 2. RevenueCat (gratuit jusqu'à 2 500 $ de revenus par mois), 3. Le webhook (RevenueCat prévient la base), 4. L'app, Bon à savoir, Ce qui est déjà fait dans le code, TITRE Premium : mettre en route les abonnements, À faire une fois (environ 1 heure, hors délais de validation Apple et Google)

### Community 33 - "0009_moderation_gestion.sql"
Cohesion: 0.09
Nodes (18): articles_audit, audit_log_at, comments_audit, flashes_audit, profiles_audit, public.admin_audit(), public.audit(), public.audit_log (+10 more)

### Community 34 - "selectStories"
Cohesion: 0.24
Nodes (16): api(), EFFORT(), from(), judgeComments(), lightModel(), mockCard(), reviewText(), rubricList() (+8 more)

### Community 35 - "Back office TITRE"
Cohesion: 0.33
Nodes (5): Back office TITRE, Ce qu'on y fait, En local, Mettre en ligne (gratuit, GitHub Pages), Premier accès

### Community 36 - "TITRE : essayer l'app sur iPhone"
Cohesion: 0.22
Nodes (8): Ce qu'il faut, La vraie app sur iPhone sans payer (7 jours), La vraie app sur iPhone sans payer et sans Mac (7 jours), Lancer (5 minutes la première fois), Le widget « Titre du jour » (écran d'accueil), Pubs Google AdMob (remplissage), TITRE : essayer l'app sur iPhone, À essayer

### Community 38 - "0024_sujets_suivis.sql"
Cohesion: 0.11
Nodes (27): flashes_published, flashes_touch, public.flashes, algo_keywords_retag, public.algo_keywords, public.find_topics(), algo_keywords_retag_flashes, flashes_tag (+19 more)

### Community 44 - "Invite.tsx"
Cohesion: 0.16
Nodes (19): currentMe(), myReferral(), Referral, referralLink(), BRAND, TEXTS, fill(), Gift (+11 more)

### Community 45 - "public.ad_campaigns"
Cohesion: 0.18
Nodes (16): public.ad_campaigns, public.ad_hit(), public.ad_stats, public.live_ads(), ad_impressions_at, ad_impressions_campaign, ad_impressions_device, ad_impressions_ip (+8 more)

### Community 46 - "auth.users"
Cohesion: 0.21
Nodes (11): public.reports, public.admin_users(), public.visits, comments_auto_suspend, public.admin_user_export(), public.admin_users(), public.audit(), public.auto_suspend() (+3 more)

### Community 47 - "0022_reconnaissance.sql"
Cohesion: 0.11
Nodes (22): public.badge_holders(), public.badges, public.badges_of(), public.grant_badge(), public.reader_card(), public.track(), public.user_badges, public.user_reads (+14 more)

### Community 48 - "q"
Cohesion: 0.40
Nodes (4): pool, q(), DIR, migrate()

### Community 49 - "app/App.tsx"
Cohesion: 0.06
Nodes (25): AccountAsk, App(), appScreen(), editionSig(), framed(), Overlay, Phase, pickDevice() (+17 more)

### Community 51 - "0002_roles.sql"
Cohesion: 0.47
Nodes (5): on_auth_user_created, profiles_guard, public.guard_profile(), public.handle_new_user(), public.is_admin()

### Community 52 - "Screens.tsx"
Cohesion: 0.16
Nodes (30): isoDay(), feel(), Bravo(), daysTxt(), Dot(), DRAWER, End(), fmt() (+22 more)

### Community 53 - "brand.ts"
Cohesion: 0.10
Nodes (24): apply(), applyRules(), applyShare(), bootBrand(), Config, DEF, fetchConfig(), FONTS (+16 more)

### Community 62 - "algo.ts"
Cohesion: 0.23
Nodes (12): fetchPicks(), deviceId(), legalText(), ping(), rpc(), flush(), loadMyEdition(), queue (+4 more)

### Community 63 - "Passer sur un serveur à soi (plus tard)"
Cohesion: 0.25
Nodes (7): Ce qui est déjà prêt, Ce qui ne marchera plus pareil, Ce qui restera lié (et pourquoi), Coûts estimés par mois (ordre de grandeur, prix à vérifier le jour venu), Le serveur visé, Passer sur un serveur à soi (plus tard), Étapes, le jour venu

### Community 64 - "public.profiles"
Cohesion: 0.14
Nodes (17): public.is_staff(), public.profiles, profiles_pseudo_lower, public.auto_hide_reported(), public.pseudo_free(), reports_auto_hide, profiles_created, public.profile_reports (+9 more)

### Community 68 - "remote.ts"
Cohesion: 0.12
Nodes (24): EMOJIS, FLASHES, PHOTOS, RUBRIC_LIST, readOffline(), saveOffline(), AppMessage, FlashRow (+16 more)

### Community 70 - "public.engine_status"
Cohesion: 0.14
Nodes (13): public.raw_items, public.sources, raw_items_published, engine_runs_started, public.engine_runs, comments_muted, public.guard_muted(), public.purge_raw_items() (+5 more)

### Community 72 - "0010_lecteurs.sql"
Cohesion: 0.16
Nodes (12): comments_mode_guard, public.app_config(), public.app_messages, public.article_emoji_stats, public.article_emojis, public.guard_comments_mode(), public.set_setting(), article_emojis_article (+4 more)

### Community 73 - "admob.native.tsx"
Cohesion: 0.60
Nodes (5): AdMobCard(), admobOn(), M, startAdMob(), unit()

### Community 74 - "Topics.tsx"
Cohesion: 0.31
Nodes (12): articleTopics(), DRAWER, FollowRow(), onTopics(), styles, TimelineView(), toggleFrom(), TopicList() (+4 more)

### Community 75 - "src/tdm.ts"
Cohesion: 0.43
Nodes (6): AI_BOTS, aiBotsBlocked(), aiRefusal(), get(), tdmReserved(), b

### Community 76 - "Cost.tsx"
Cohesion: 0.31
Nodes (8): CostEstimate(), EFFORT, estimate(), eur(), fit(), Parts, PRICE, SpendDay

### Community 77 - "offline.native.ts"
Cohesion: 0.60
Nodes (3): file(), readOffline(), saveOffline()

### Community 78 - "notify.ts"
Cohesion: 0.36
Nodes (9): getLocal(), setLocal(), notifBody(), notifWanted(), onRecapTap(), parse(), schedule(), setNotif() (+1 more)

### Community 79 - "public.app_settings"
Cohesion: 0.07
Nodes (25): public.admin_settings(), public.app_settings, public.handle_new_user(), public.needs_admin(), public.set_setting(), public.set_setting(), public.set_setting(), public.has_insult() (+17 more)

## Knowledge Gaps
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Api` connect `Api` to `src/App.tsx`, `data.ts`, `admin/src/Premium.tsx`, `Ads.tsx`, `Brand.tsx`, `Algo.tsx`, `Account`, `admin/src/Badges.tsx`, `Referral.tsx`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `public.articles` be split into smaller, more focused modules?**
  _Cohesion score 0.08141321044546851 - nodes in this community are weakly interconnected._
- **Why does `auth.users` connect `auth.users` to `public.articles`, `public.profiles`, `0009_moderation_gestion.sql`, `0024_sujets_suivis.sql`, `public.engine_status`, `0010_lecteurs.sql`, `public.ad_campaigns`, `public.app_settings`, `0022_reconnaissance.sql`, `0002_roles.sql`, `public`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `src/App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06321334503950835 - nodes in this community are weakly interconnected._
- **Why does `public.profiles` connect `public.profiles` to `public.articles`, `0009_moderation_gestion.sql`, `public.engine_status`, `auth.users`, `public.app_settings`, `0022_reconnaissance.sql`, `0002_roles.sql`, `public`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `data.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04265873015873016 - nodes in this community are weakly interconnected._
- **Should `Api` be split into smaller, more focused modules?**
  _Cohesion score 0.03389830508474576 - nodes in this community are weakly interconnected._