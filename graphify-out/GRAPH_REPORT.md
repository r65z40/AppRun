# Graph Report - AppRun  (2026-12-01)

## Corpus Check
- 141 files · ~160,828 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 4, .xml 4, .example 3)

## Summary
- 1486 nodes · 3566 edges · 74 communities (50 shown, 24 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6b97e445`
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
- remote.ts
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
- Sheets.tsx
- headline.ts
- Referral.tsx
- public.profiles
- collect.ts
- À faire une fois (environ 1 heure, hors délais de validation Apple et Google)
- auth.users
- selectStories
- Back office TITRE
- TITRE : essayer l'app sur iPhone
- 0024_sujets_suivis.sql
- setup-sql.sh
- run-local.sh
- Invite.tsx
- public.ad_campaigns
- public.reader_card
- anon
- q
- app/App.tsx
- 0002_roles.sql
- Screens.tsx
- brand.ts
- algo.sql
- follow.sql
- Account.tsx
- Passer sur un serveur à soi (plus tard)
- public.engine_status
- cron.sh
- 0042_pseudo_6_semaines.sql
- Cost.tsx
- public.app_settings

## God Nodes (most connected - your core abstractions)
1. `Main()` - 79 edges
2. `Api` - 72 edges
3. `public.profiles` - 67 edges
4. `public.articles` - 52 edges
5. `public.comments` - 41 edges
6. `auth.users` - 40 edges
7. `feel()` - 33 edges
8. `public.app_settings` - 31 edges
9. `App()` - 25 edges
10. `Account()` - 24 edges

## Surprising Connections (you probably didn't know these)
- `public.is_admin()` --reads_from--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0002_roles.sql → backend/supabase/migrations/0001_init.sql
- `public.handle_new_user()` --writes_to--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0005_settings.sql → backend/supabase/migrations/0001_init.sql
- `public.needs_admin()` --reads_from--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0005_settings.sql → backend/supabase/migrations/0001_init.sql
- `public.is_moderator()` --reads_from--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0009_moderation_gestion.sql → backend/supabase/migrations/0001_init.sql
- `public.member_notes` --references--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0041_moderation_a_la_main.sql → backend/supabase/migrations/0001_init.sql

## Import Cycles
- 2-file cycle: `admin/src/data.ts -> admin/src/demo.ts -> admin/src/data.ts`

## Communities (74 total, 24 thin omitted)

### Community 0 - "public.articles"
Cohesion: 0.09
Nodes (47): articles_edition, articles_touch, comments_article, public.article_stats, public.articles, public.comment_votes, public.comments, public.editions (+39 more)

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
Cohesion: 0.11
Nodes (28): isPremium(), loadPlans(), MySub, mySubscription(), Plan, reloadMe(), TEXTS, day() (+20 more)

### Community 8 - "remote.ts"
Cohesion: 0.12
Nodes (23): EMOJIS, FLASHES, PHOTOS, RUBRIC_LIST, AppMessage, FlashRow, get(), headers() (+15 more)

### Community 9 - "Brand.tsx"
Cohesion: 0.08
Nodes (39): Brand, BrandPage(), COLORS, DAYS, FONT_CSS, FONTS, FORMATS, HOURS (+31 more)

### Community 10 - "flash.ts"
Cohesion: 0.14
Nodes (19): cost(), model(), usage, cfg, snapshot(), alerts(), args, AUTO (+11 more)

### Community 11 - "Main"
Cohesion: 0.13
Nodes (23): Main(), api(), blockAuthor(), currentMe(), deleteComment(), isLive(), legalText(), myEmojis() (+15 more)

### Community 12 - "Feed.tsx"
Cohesion: 0.16
Nodes (26): AdMobCard(), flashTime(), Background(), CardContent(), ColumnStack(), EmojiPicker(), FactRow(), Feed() (+18 more)

### Community 13 - "Algo.tsx"
Cohesion: 0.10
Nodes (20): AlgoConf, AlgoPage(), DEFAULTS, demoReader, demoStats, demoWords, Keyword, ok() (+12 more)

### Community 14 - "ShareCard.tsx"
Cohesion: 0.08
Nodes (30): rubricOf(), Welcome(), Job, plain(), Result, shareArticle(), ShareCardHost(), ShareCardView() (+22 more)

### Community 15 - "run.ts"
Cohesion: 0.14
Nodes (20): cardText(), cleanAngles(), doubtIssue(), minorIssue(), setRubricHints(), Story, Alert, sendTopicAlerts() (+12 more)

### Community 16 - "account.ts"
Cohesion: 0.15
Nodes (29): ago(), auth(), back(), catchReferral(), claimReferral(), cleanCode(), colorOf(), COLORS (+21 more)

### Community 17 - "iphone-gratuit.js"
Cohesion: 0.25
Nodes (4): app, { execSync }, fs, original

### Community 18 - "guard.ts"
Cohesion: 0.13
Nodes (13): AiStopped, budget, CardOut, Item, budget27, clean, invented, items (+5 more)

### Community 19 - "edition.ts"
Cohesion: 0.07
Nodes (38): admobOn(), adHit(), ADMOB, ADS, DEMO, Ev, flush(), key() (+30 more)

### Community 20 - "admin/src/Badges.tsx"
Cohesion: 0.11
Nodes (17): Badge, BadgeRow(), BadgesPage(), Conf, CONF, ConfPanel(), demo, demoHolders (+9 more)

### Community 21 - "Essayer TITRE en vrai (environ 15 minutes)"
Cohesion: 0.10
Nodes (17): Algorithme « Mon édition » (sans IA), Ce qui reste ouvert, Dernière minute, En local, Moteur de contenu TITRE, Sujets suivis, À brancher (une fois), 1. Supabase : créer la base et noter 3 valeurs (5 min) (+9 more)

### Community 22 - "Topics.tsx"
Cohesion: 0.11
Nodes (32): articleTopics(), DEMO_LIST, DEMO_WORDS, demoHas(), demoRead(), demoState(), demoTimeline(), DRAWER (+24 more)

### Community 23 - "pexels.ts"
Cohesion: 0.29
Nodes (10): findPhoto(), fromPexels(), fromUnsplash(), pexels(), pexelsOn(), PickedPhoto, PPhoto, unsplash() (+2 more)

### Community 25 - "src/mail.ts"
Cohesion: 0.14
Nodes (20): authPatch(), env(), main(), save(), Brand, brand(), env(), esc() (+12 more)

### Community 26 - "Règles pour Claude sur TITRE"
Cohesion: 0.40
Nodes (4): 1. Toujours le skill « ponytail », 2. Toujours la carte Graphify, 3. Rappels du projet, Règles pour Claude sur TITRE

### Community 27 - "Sheets.tsx"
Cohesion: 0.12
Nodes (34): BadgeIcons(), BadgeList(), BadgeToast(), pseudoColor(), ReaderCardView(), s, SavedTime(), Spark() (+26 more)

### Community 28 - "headline.ts"
Cohesion: 0.17
Nodes (7): BRAND, RUBRICS, syncWidget(), WidgetProps, widget, widget, pushWidget()

### Community 29 - "Referral.tsx"
Cohesion: 0.08
Nodes (22): api, sb, DEFAULTS, demoStats, fmt(), FollowConf, FollowPage(), ok() (+14 more)

### Community 30 - "public.profiles"
Cohesion: 0.10
Nodes (32): public.is_staff(), public.profiles, comments_guard, profiles_pseudo_lower, public.guard_comment(), public.pseudo_free(), promo_attempts_user, public.admin_grant_premium() (+24 more)

### Community 31 - "collect.ts"
Cohesion: 0.18
Nodes (14): collect(), collectAll(), CollectResult, slug(), Source, arr(), clean(), FeedItem (+6 more)

### Community 32 - "À faire une fois (environ 1 heure, hors délais de validation Apple et Google)"
Cohesion: 0.22
Nodes (8): 1. Les stores, 2. RevenueCat (gratuit jusqu'à 2 500 $ de revenus par mois), 3. Le webhook (RevenueCat prévient la base), 4. L'app, Bon à savoir, Ce qui est déjà fait dans le code, TITRE Premium : mettre en route les abonnements, À faire une fois (environ 1 heure, hors délais de validation Apple et Google)

### Community 33 - "auth.users"
Cohesion: 0.07
Nodes (35): public.reports, public.auto_hide_reported(), reports_auto_hide, articles_audit, audit_log_at, comments_audit, flashes_audit, profiles_audit (+27 more)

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
Nodes (28): flashes_published, flashes_touch, public.flashes, public.algo_keywords, public.find_topics(), algo_keywords_retag_flashes, flashes_tag, public.drop_push() (+20 more)

### Community 44 - "Invite.tsx"
Cohesion: 0.36
Nodes (8): myReferral(), Referral, referralLink(), Invite(), plural(), s, Stat(), GradButton()

### Community 45 - "public.ad_campaigns"
Cohesion: 0.18
Nodes (15): public.ad_campaigns, public.ad_hit(), public.ad_stats, public.live_ads(), ad_impressions_at, ad_impressions_campaign, ad_impressions_device, ad_impressions_ip (+7 more)

### Community 46 - "public.reader_card"
Cohesion: 0.29
Nodes (5): comments_auto_suspend, public.auto_suspend(), public.reader_card(), public.profile_reports, public.report_profile()

### Community 47 - "anon"
Cohesion: 0.09
Nodes (32): public.suspend_user(), public.setting_json(), public.setting_int(), public.ai_spend(), public.badge_holders(), public.badges, public.badges_of(), public.grant_badge() (+24 more)

### Community 48 - "q"
Cohesion: 0.40
Nodes (4): pool, q(), DIR, migrate()

### Community 49 - "app/App.tsx"
Cohesion: 0.07
Nodes (28): AccountAsk, App(), appScreen(), editionSig(), fetchPicks(), framed(), Overlay, Phase (+20 more)

### Community 51 - "0002_roles.sql"
Cohesion: 0.47
Nodes (5): on_auth_user_created, profiles_guard, public.guard_profile(), public.handle_new_user(), public.is_admin()

### Community 52 - "Screens.tsx"
Cohesion: 0.13
Nodes (28): accountsOn, Bravo(), daysTxt(), Dot(), DRAWER, End(), fmt(), fmtMin() (+20 more)

### Community 53 - "brand.ts"
Cohesion: 0.07
Nodes (33): Boot(), getLocal(), setLocal(), AdMobCard(), admobOn(), M, startAdMob(), unit() (+25 more)

### Community 62 - "Account.tsx"
Cohesion: 0.23
Nodes (14): Account(), blockedCount(), deleteAccount(), DRAWER, emit(), Field(), Mode, readerCard() (+6 more)

### Community 63 - "Passer sur un serveur à soi (plus tard)"
Cohesion: 0.25
Nodes (7): Ce qui est déjà prêt, Ce qui ne marchera plus pareil, Ce qui restera lié (et pourquoi), Coûts estimés par mois (ordre de grandeur, prix à vérifier le jour venu), Le serveur visé, Passer sur un serveur à soi (plus tard), Étapes, le jour venu

### Community 64 - "public.engine_status"
Cohesion: 0.11
Nodes (17): public.raw_items, public.sources, raw_items_published, engine_runs_started, public.engine_runs, public.purge_raw_items(), public.source_stats(), raw_items_when (+9 more)

### Community 76 - "Cost.tsx"
Cohesion: 0.31
Nodes (8): CostEstimate(), EFFORT, estimate(), eur(), fit(), Parts, PRICE, SpendDay

### Community 79 - "public.app_settings"
Cohesion: 0.06
Nodes (32): public.admin_settings(), public.app_settings, public.handle_new_user(), public.needs_admin(), public.set_setting(), public.set_setting(), public.set_setting(), comments_mode_guard (+24 more)

## Knowledge Gaps
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Api` connect `Api` to `src/App.tsx`, `data.ts`, `admin/src/Premium.tsx`, `Ads.tsx`, `Brand.tsx`, `Algo.tsx`, `admin/src/Badges.tsx`, `Referral.tsx`, `Account.tsx`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Should `public.articles` be split into smaller, more focused modules?**
  _Cohesion score 0.08883693746347165 - nodes in this community are weakly interconnected._
- **Why does `auth.users` connect `auth.users` to `public.articles`, `public.engine_status`, `0024_sujets_suivis.sql`, `public.ad_campaigns`, `public.reader_card`, `public.app_settings`, `anon`, `0002_roles.sql`, `public.profiles`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `src/App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06321334503950835 - nodes in this community are weakly interconnected._
- **Why does `PremiumApi` connect `admin/src/Premium.tsx` to `src/App.tsx`?**
  _High betweenness centrality (0.010) - this node is a cross-community bridge._
- **Should `data.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04265873015873016 - nodes in this community are weakly interconnected._
- **Should `Api` be split into smaller, more focused modules?**
  _Cohesion score 0.03389830508474576 - nodes in this community are weakly interconnected._