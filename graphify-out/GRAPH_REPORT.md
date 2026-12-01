# Graph Report - AppRun  (2026-12-01)

## Corpus Check
- 138 files · ~159,142 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 4, .xml 4, .example 3)

## Summary
- 1476 nodes · 3542 edges · 77 communities (52 shown, 25 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c5faa73a`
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
- remote.ts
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
- public.article_topics
- widget.android.tsx
- Referral.tsx
- 0014_premium.sql
- rss.ts
- À faire une fois (environ 1 heure, hors délais de validation Apple et Google)
- public.app_settings
- admob.native.tsx
- Back office TITRE
- TITRE : essayer l'app sur iPhone
- anon
- setup-sql.sh
- run-local.sh
- 0015_algorithme.sql
- public.ad_campaigns
- public.dashboard
- 0022_reconnaissance.sql
- q
- UserError
- src/tdm.ts
- brand.ts
- algo.sql
- follow.sql
- Account.tsx
- Passer sur un serveur à soi (plus tard)
- public.profiles
- cron.sh
- ShareCard.tsx
- public.rubrics
- app/App.tsx
- 0001_init.sql
- public.articles
- Cost.tsx
- public.flashes

## God Nodes (most connected - your core abstractions)
1. `Main()` - 79 edges
2. `Api` - 72 edges
3. `public.profiles` - 65 edges
4. `public.articles` - 49 edges
5. `auth.users` - 40 edges
6. `public.comments` - 38 edges
7. `feel()` - 33 edges
8. `public.app_settings` - 30 edges
9. `App()` - 25 edges
10. `Account()` - 24 edges

## Surprising Connections (you probably didn't know these)
- `public.handle_new_user()` --writes_to--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0005_settings.sql → backend/supabase/migrations/0001_init.sql
- `public.needs_admin()` --reads_from--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0005_settings.sql → backend/supabase/migrations/0001_init.sql
- `public.is_moderator()` --reads_from--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0009_moderation_gestion.sql → backend/supabase/migrations/0001_init.sql
- `profiles_created` --indexes--> `public.profiles`  [EXTRACTED]
  backend/supabase/migrations/0022_reconnaissance.sql → backend/supabase/migrations/0001_init.sql
- `comments_user` --indexes--> `public.comments`  [EXTRACTED]
  backend/supabase/migrations/0030_securite_perfs.sql → backend/supabase/migrations/0001_init.sql

## Import Cycles
- 2-file cycle: `admin/src/data.ts -> admin/src/demo.ts -> admin/src/data.ts`

## Communities (77 total, 25 thin omitted)

### Community 0 - "0024_sujets_suivis.sql"
Cohesion: 0.17
Nodes (16): flashes_tag, public.drop_push(), public.follow_stats(), public.push_devices, public.register_push(), public.tag_flash(), public.take_topic_alerts(), public.topic_alerts (+8 more)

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
Nodes (27): isPremium(), loadPlans(), MySub, mySubscription(), Plan, TEXTS, day(), DEMO_PLANS (+19 more)

### Community 8 - "remote.ts"
Cohesion: 0.09
Nodes (27): BRAND, RECAP, EMOJIS, FLASHES, PHOTOS, RUBRIC_LIST, RUBRICS, syncWidget() (+19 more)

### Community 9 - "Brand.tsx"
Cohesion: 0.08
Nodes (39): Brand, BrandPage(), COLORS, DAYS, FONT_CSS, FONTS, FORMATS, HOURS (+31 more)

### Community 10 - "auth.users"
Cohesion: 0.09
Nodes (40): public.comment_votes, public.comments, public.reports, public.auto_hide_reported(), reports_auto_hide, articles_audit, audit_log_at, comments_audit (+32 more)

### Community 11 - "account.ts"
Cohesion: 0.12
Nodes (31): Main(), ago(), api(), blockAuthor(), colorOf(), COLORS, currentMe(), deleteAccount() (+23 more)

### Community 12 - "Feed.tsx"
Cohesion: 0.07
Nodes (63): BadgeIcons(), BadgeList(), BadgeToast(), pseudoColor(), ReaderCardView(), s, SavedTime(), Spark() (+55 more)

### Community 13 - "Algo.tsx"
Cohesion: 0.10
Nodes (20): AlgoConf, AlgoPage(), DEFAULTS, demoReader, demoStats, demoWords, Keyword, ok() (+12 more)

### Community 14 - "Screens.tsx"
Cohesion: 0.09
Nodes (42): accountsOn, cap(), dayLabel(), flashTime(), fmt(), isoDay(), shortDay(), todayLabel() (+34 more)

### Community 15 - "run.ts"
Cohesion: 0.11
Nodes (35): cardText(), cleanAngles(), doubtIssue(), minorIssue(), model(), setRubricHints(), Story, usage (+27 more)

### Community 16 - "Invite.tsx"
Cohesion: 0.36
Nodes (8): myReferral(), Referral, referralLink(), Invite(), plural(), s, Stat(), GradButton()

### Community 17 - "iphone-gratuit.js"
Cohesion: 0.25
Nodes (4): app, { execSync }, fs, original

### Community 18 - "guard.ts"
Cohesion: 0.10
Nodes (21): AiStopped, budget, CardOut, checkCard(), checkFlash(), cleanFacts(), guardText(), Item (+13 more)

### Community 19 - "ads.ts"
Cohesion: 0.12
Nodes (22): admobOn(), adHit(), ADMOB, ADS, DEMO, Ev, flush(), key() (+14 more)

### Community 20 - "admin/src/Badges.tsx"
Cohesion: 0.11
Nodes (17): Badge, BadgeRow(), BadgesPage(), Conf, CONF, ConfPanel(), demo, demoHolders (+9 more)

### Community 21 - "Essayer TITRE en vrai (environ 15 minutes)"
Cohesion: 0.10
Nodes (17): Algorithme « Mon édition » (sans IA), Ce qui reste ouvert, Dernière minute, En local, Moteur de contenu TITRE, Sujets suivis, À brancher (une fois), 1. Supabase : créer la base et noter 3 valeurs (5 min) (+9 more)

### Community 22 - "Topics.tsx"
Cohesion: 0.08
Nodes (39): deviceId(), C, GRAD, articleTopics(), DEMO_LIST, DEMO_WORDS, demoHas(), demoRead() (+31 more)

### Community 23 - "pexels.ts"
Cohesion: 0.29
Nodes (10): findPhoto(), fromPexels(), fromUnsplash(), pexels(), pexelsOn(), PickedPhoto, PPhoto, unsplash() (+2 more)

### Community 25 - "src/mail.ts"
Cohesion: 0.22
Nodes (14): authPatch(), env(), main(), save(), Brand, brand(), env(), esc() (+6 more)

### Community 26 - "Règles pour Claude sur TITRE"
Cohesion: 0.40
Nodes (4): 1. Toujours le skill « ponytail », 2. Toujours la carte Graphify, 3. Rappels du projet, Règles pour Claude sur TITRE

### Community 27 - "public.article_topics"
Cohesion: 0.36
Nodes (8): algo_keywords_retag, public.algo_keywords, public.article_topics, public.find_topics(), public.retag_articles(), public.follow_topic(), public.my_topics(), public.topics_of()

### Community 29 - "Referral.tsx"
Cohesion: 0.08
Nodes (22): api, sb, DEFAULTS, demoStats, fmt(), FollowConf, FollowPage(), ok() (+14 more)

### Community 30 - "0014_premium.sql"
Cohesion: 0.13
Nodes (24): promo_attempts_user, public.admin_grant_premium(), public.admin_revoke_premium(), public.admin_sub_events(), public.admin_subscribers(), public.apply_store_event(), public.expire_premium(), public.give_days() (+16 more)

### Community 31 - "rss.ts"
Cohesion: 0.29
Nodes (8): arr(), clean(), FeedItem, Fetched, parseFeed(), parser, text(), toDate()

### Community 32 - "À faire une fois (environ 1 heure, hors délais de validation Apple et Google)"
Cohesion: 0.22
Nodes (8): 1. Les stores, 2. RevenueCat (gratuit jusqu'à 2 500 $ de revenus par mois), 3. Le webhook (RevenueCat prévient la base), 4. L'app, Bon à savoir, Ce qui est déjà fait dans le code, TITRE Premium : mettre en route les abonnements, À faire une fois (environ 1 heure, hors délais de validation Apple et Google)

### Community 33 - "public.app_settings"
Cohesion: 0.07
Nodes (28): public.admin_settings(), public.app_settings, public.handle_new_user(), public.needs_admin(), public.set_setting(), public.set_setting(), public.set_setting(), public.has_insult() (+20 more)

### Community 34 - "admob.native.tsx"
Cohesion: 0.60
Nodes (5): AdMobCard(), admobOn(), M, startAdMob(), unit()

### Community 35 - "Back office TITRE"
Cohesion: 0.33
Nodes (5): Back office TITRE, Ce qu'on y fait, En local, Mettre en ligne (gratuit, GitHub Pages), Premier accès

### Community 36 - "TITRE : essayer l'app sur iPhone"
Cohesion: 0.22
Nodes (8): Ce qu'il faut, La vraie app sur iPhone sans payer (7 jours), La vraie app sur iPhone sans payer et sans Mac (7 jours), Lancer (5 minutes la première fois), Le widget « Titre du jour » (écran d'accueil), Pubs Google AdMob (remplissage), TITRE : essayer l'app sur iPhone, À essayer

### Community 38 - "anon"
Cohesion: 0.11
Nodes (17): engine_runs_started, public.engine_runs, public.sync_premium(), public.setting_json(), public.setting_int(), public.ai_spend(), public.dispatch_log, public.dispatch_status() (+9 more)

### Community 44 - "0015_algorithme.sql"
Cohesion: 0.17
Nodes (16): public.editions, articles_topics, _cand, public.admin_reader_algo(), public.algo_stats(), public.compose_edition(), public.purge_reading_events(), public.reader_taste() (+8 more)

### Community 45 - "public.ad_campaigns"
Cohesion: 0.18
Nodes (15): public.ad_campaigns, public.ad_hit(), public.ad_stats, public.live_ads(), ad_impressions_at, ad_impressions_campaign, ad_impressions_device, ad_impressions_ip (+7 more)

### Community 47 - "0022_reconnaissance.sql"
Cohesion: 0.11
Nodes (22): profiles_created, public.badge_holders(), public.badges, public.badges_of(), public.grant_badge(), public.track(), public.user_badges, public.user_reads (+14 more)

### Community 48 - "q"
Cohesion: 0.14
Nodes (13): collect(), collectAll(), CollectResult, slug(), Source, cfg, pool, q() (+5 more)

### Community 49 - "UserError"
Cohesion: 0.25
Nodes (11): catchReferral(), claimReferral(), cleanCode(), loadMe(), ping(), redeemCode(), reloadMe(), reportComment() (+3 more)

### Community 51 - "src/tdm.ts"
Cohesion: 0.43
Nodes (6): AI_BOTS, aiBotsBlocked(), aiRefusal(), get(), tdmReserved(), b

### Community 53 - "brand.ts"
Cohesion: 0.12
Nodes (24): getLocal(), setLocal(), apply(), applyRules(), applyShare(), bootBrand(), Config, DEF (+16 more)

### Community 62 - "Account.tsx"
Cohesion: 0.17
Nodes (23): Account(), auth(), back(), blockedCount(), DRAWER, emit(), Field(), french() (+15 more)

### Community 63 - "Passer sur un serveur à soi (plus tard)"
Cohesion: 0.25
Nodes (7): Ce qui est déjà prêt, Ce qui ne marchera plus pareil, Ce qui restera lié (et pourquoi), Coûts estimés par mois (ordre de grandeur, prix à vérifier le jour venu), Le serveur visé, Passer sur un serveur à soi (plus tard), Étapes, le jour venu

### Community 64 - "public.profiles"
Cohesion: 0.11
Nodes (23): public.profiles, on_auth_user_created, profiles_guard, public.guard_profile(), public.handle_new_user(), public.is_admin(), comments_guard, profiles_pseudo_lower (+15 more)

### Community 70 - "ShareCard.tsx"
Cohesion: 0.10
Nodes (24): onShare(), Job, plain(), Result, shareArticle(), ShareCardHost(), ShareCardView(), shareLink() (+16 more)

### Community 72 - "public.rubrics"
Cohesion: 0.32
Nodes (5): public.rubrics, _cand, public.compose_edition(), _cand, public.compose_edition()

### Community 73 - "app/App.tsx"
Cohesion: 0.06
Nodes (31): AccountAsk, App(), appScreen(), editionSig(), fetchPicks(), framed(), Overlay, Phase (+23 more)

### Community 74 - "0001_init.sql"
Cohesion: 0.23
Nodes (11): articles_edition, articles_touch, comments_article, public.is_staff(), public.raw_items, public.sources, public.touch_updated_at(), raw_items_published (+3 more)

### Community 75 - "public.articles"
Cohesion: 0.17
Nodes (13): public.article_stats, public.articles, public.reactions, public.top_articles(), public.article_emoji_stats, public.article_emojis, public.article_stats, articles_run (+5 more)

### Community 76 - "Cost.tsx"
Cohesion: 0.31
Nodes (8): CostEstimate(), EFFORT, estimate(), eur(), fit(), Parts, PRICE, SpendDay

### Community 77 - "public.flashes"
Cohesion: 0.38
Nodes (6): flashes_published, flashes_touch, public.flashes, algo_keywords_retag_flashes, public.retag_flashes(), flashes_run

## Knowledge Gaps
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Api` connect `Api` to `src/App.tsx`, `data.ts`, `admin/src/Premium.tsx`, `Ads.tsx`, `Brand.tsx`, `Algo.tsx`, `admin/src/Badges.tsx`, `Referral.tsx`, `Account.tsx`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `src/App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06321334503950835 - nodes in this community are weakly interconnected._
- **Why does `feel()` connect `Feed.tsx` to `app/src/Premium.tsx`, `app/App.tsx`, `account.ts`, `Screens.tsx`, `Invite.tsx`, `Topics.tsx`, `Account.tsx`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `data.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04265873015873016 - nodes in this community are weakly interconnected._
- **Why does `auth.users` connect `auth.users` to `public.profiles`, `public.app_settings`, `0024_sujets_suivis.sql`, `anon`, `public.articles`, `0015_algorithme.sql`, `public.flashes`, `public.ad_campaigns`, `0022_reconnaissance.sql`, `0014_premium.sql`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `Api` be split into smaller, more focused modules?**
  _Cohesion score 0.03389830508474576 - nodes in this community are weakly interconnected._
- **Should `admin/src/Premium.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07575757575757576 - nodes in this community are weakly interconnected._