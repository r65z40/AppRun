# Graph Report - AppRun  (2026-12-04)

## Corpus Check
- 152 files · ~171,265 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 4, .xml 4, .example 3)

## Summary
- 1573 nodes · 3786 edges · 81 communities (57 shown, 24 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `51237af4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- 0015_algorithme.sql
- src/App.tsx
- data.ts
- Api
- admin/src/Premium.tsx
- ai.ts
- Ads.tsx
- app/src/Premium.tsx
- edition.ts
- Brand.tsx
- flash.ts
- ref_react_native
- Feed.tsx
- Algo.tsx
- Topics.tsx
- run.ts
- Account.tsx
- iphone-gratuit.js
- 0024_sujets_suivis.sql
- app/App.tsx
- admin/src/Badges.tsx
- Essayer TITRE en vrai (environ 15 minutes)
- topics.ts
- pexels.ts
- src/mail.ts
- Règles pour Claude sur TITRE
- account.ts
- headline.ts
- Referral.tsx
- public.profiles
- collect.ts
- À faire une fois (environ 1 heure, hors délais de validation Apple et Google)
- 0009_moderation_gestion.sql
- app/src/Badges.tsx
- Back office TITRE
- TITRE : essayer l'app sur iPhone
- selectStories
- setup-sql.sh
- run-local.sh
- Invite.tsx
- public.ad_campaigns
- public.articles
- anon
- q
- public
- public.engine_status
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
- notify.ts
- src/tdm.ts
- Cost.tsx
- offline.native.ts
- public.ab_results
- retention.sql

## God Nodes (most connected - your core abstractions)
1. `Main()` - 85 edges
2. `Api` - 76 edges
3. `public.profiles` - 74 edges
4. `public.articles` - 54 edges
5. `public.comments` - 42 edges
6. `auth.users` - 42 edges
7. `public.app_settings` - 36 edges
8. `feel()` - 34 edges
9. `public.audit_log` - 29 edges
10. `App()` - 26 edges

## Surprising Connections (you probably didn't know these)
- `Main()` --indirect_call--> `takeGift()`  [INFERRED]
  app/App.tsx → app/src/Invite.tsx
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

## Communities (81 total, 24 thin omitted)

### Community 0 - "0015_algorithme.sql"
Cohesion: 0.11
Nodes (27): public.editions, public.reactions, public.rubrics, algo_keywords_retag, articles_topics, _cand, public.admin_reader_algo(), public.algo_conf() (+19 more)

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
Nodes (27): isPremium(), loadPlans(), mySubscription(), redeemCode(), reloadMe(), useMe(), day(), DEMO_PLANS (+19 more)

### Community 8 - "edition.ts"
Cohesion: 0.06
Nodes (43): admobOn(), adHit(), ADMOB, ADS, DEMO, Ev, flush(), key() (+35 more)

### Community 9 - "Brand.tsx"
Cohesion: 0.07
Nodes (43): Ab, AbTab(), abVerdict(), Brand, BrandPage(), COLORS, DAYS, FONT_CSS (+35 more)

### Community 10 - "flash.ts"
Cohesion: 0.14
Nodes (17): setRubricHints(), cfg, snapshot(), dedupe(), key(), Raw, url(), alerts() (+9 more)

### Community 11 - "ref_react_native"
Cohesion: 0.12
Nodes (17): fetchPicks(), deviceId(), legalText(), ping(), rpc(), flush(), loadMyEdition(), queue (+9 more)

### Community 12 - "Feed.tsx"
Cohesion: 0.12
Nodes (37): AdMobCard(), flashTime(), rubricOf(), Background(), blurred(), CardContent(), ColumnStack(), EmojiPicker() (+29 more)

### Community 13 - "Algo.tsx"
Cohesion: 0.10
Nodes (20): AlgoConf, AlgoPage(), DEFAULTS, demoReader, demoStats, demoWords, Keyword, ok() (+12 more)

### Community 14 - "Topics.tsx"
Cohesion: 0.09
Nodes (27): BASE, BaseColors, C, derive(), DRAWER_MS, F, GRAD, GRAD3 (+19 more)

### Community 15 - "run.ts"
Cohesion: 0.16
Nodes (19): cardText(), cost(), doubtIssue(), minorIssue(), model(), Story, usage, Journal (+11 more)

### Community 16 - "Account.tsx"
Cohesion: 0.16
Nodes (30): Account(), auth(), back(), blockedCount(), catchReferral(), claimReferral(), cleanCode(), deleteAccount() (+22 more)

### Community 17 - "iphone-gratuit.js"
Cohesion: 0.25
Nodes (4): app, { execSync }, fs, original

### Community 18 - "0024_sujets_suivis.sql"
Cohesion: 0.11
Nodes (28): flashes_published, flashes_touch, public.flashes, public.algo_keywords, public.find_topics(), algo_keywords_retag_flashes, flashes_tag, public.drop_push() (+20 more)

### Community 19 - "app/App.tsx"
Cohesion: 0.09
Nodes (20): AccountAsk, App(), appScreen(), editionSig(), framed(), Overlay, Phase, pickDevice() (+12 more)

### Community 20 - "admin/src/Badges.tsx"
Cohesion: 0.11
Nodes (17): Badge, BadgeRow(), BadgesPage(), Conf, CONF, ConfPanel(), demo, demoHolders (+9 more)

### Community 21 - "Essayer TITRE en vrai (environ 15 minutes)"
Cohesion: 0.10
Nodes (17): Algorithme « Mon édition » (sans IA), Ce qui reste ouvert, Dernière minute, En local, Moteur de contenu TITRE, Sujets suivis, À brancher (une fois), 1. Supabase : créer la base et noter 3 valeurs (5 min) (+9 more)

### Community 22 - "topics.ts"
Cohesion: 0.13
Nodes (14): DEMO_LIST, DEMO_WORDS, demoHas(), demoTimeline(), Followed, Listener, listeners, norm() (+6 more)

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
Cohesion: 0.10
Nodes (34): Main(), ago(), api(), blockAuthor(), colorOf(), COLORS, deleteComment(), isLive() (+26 more)

### Community 28 - "headline.ts"
Cohesion: 0.18
Nodes (6): BRAND, syncWidget(), WidgetProps, widget, widget, pushWidget()

### Community 29 - "Referral.tsx"
Cohesion: 0.18
Nodes (11): Admin, Conf, CONF, ConfPanel(), date(), demo, Recent, ReferralPage() (+3 more)

### Community 30 - "public.profiles"
Cohesion: 0.08
Nodes (40): public.profiles, promo_attempts_user, public.admin_grant_premium(), public.admin_revoke_premium(), public.admin_sub_events(), public.admin_subscribers(), public.apply_store_event(), public.expire_premium() (+32 more)

### Community 31 - "collect.ts"
Cohesion: 0.19
Nodes (14): collect(), collectAll(), CollectResult, slug(), Source, arr(), clean(), FeedItem (+6 more)

### Community 32 - "À faire une fois (environ 1 heure, hors délais de validation Apple et Google)"
Cohesion: 0.22
Nodes (8): 1. Les stores, 2. RevenueCat (gratuit jusqu'à 2 500 $ de revenus par mois), 3. Le webhook (RevenueCat prévient la base), 4. L'app, Bon à savoir, Ce qui est déjà fait dans le code, TITRE Premium : mettre en route les abonnements, À faire une fois (environ 1 heure, hors délais de validation Apple et Google)

### Community 33 - "0009_moderation_gestion.sql"
Cohesion: 0.10
Nodes (12): articles_audit, audit_log_at, comments_audit, flashes_audit, profiles_audit, public.audit(), public.dashboard(), public.has_insult() (+4 more)

### Community 34 - "app/src/Badges.tsx"
Cohesion: 0.30
Nodes (11): BadgeIcons(), BadgeList(), BadgeToast(), pseudoColor(), ReaderCardView(), s, SavedTime(), Spark() (+3 more)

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
Cohesion: 0.20
Nodes (18): currentMe(), myReferral(), Referral, referralLink(), fill(), Gift, GiftCta(), GiftNote() (+10 more)

### Community 45 - "public.ad_campaigns"
Cohesion: 0.18
Nodes (15): public.ad_campaigns, public.ad_hit(), public.ad_stats, public.live_ads(), ad_impressions_at, ad_impressions_campaign, ad_impressions_device, ad_impressions_ip (+7 more)

### Community 46 - "public.articles"
Cohesion: 0.09
Nodes (37): articles_edition, articles_touch, comments_article, public.article_stats, public.articles, public.comment_votes, public.comments, public.is_staff() (+29 more)

### Community 47 - "anon"
Cohesion: 0.10
Nodes (27): public.setting_json(), public.setting_int(), profiles_created, public.app_config(), public.badge_holders(), public.badges, public.badges_of(), public.grant_badge() (+19 more)

### Community 48 - "q"
Cohesion: 0.24
Nodes (7): Alert, sendTopicAlerts(), pool, q(), Light, DIR, migrate()

### Community 49 - "public"
Cohesion: 0.14
Nodes (24): public.reports, public.admin_audit(), public.admin_users(), public.audit_log, public.delete_user(), public.set_banned(), public.visits, public.admin_user_detail() (+16 more)

### Community 51 - "public.engine_status"
Cohesion: 0.11
Nodes (16): public.raw_items, public.sources, raw_items_published, comments_auto_suspend, comments_muted, public.auto_suspend(), public.guard_muted(), public.purge_raw_items() (+8 more)

### Community 52 - "Screens.tsx"
Cohesion: 0.10
Nodes (37): accountsOn, cap(), dayLabel(), fmt(), isoDay(), shortDay(), todayLabel(), tomorrowLabel() (+29 more)

### Community 53 - "brand.ts"
Cohesion: 0.09
Nodes (24): Boot(), AdMobCard(), admobOn(), M, startAdMob(), unit(), abVariant(), apply() (+16 more)

### Community 62 - "Follow.tsx"
Cohesion: 0.14
Nodes (11): api, sb, DEFAULTS, demoStats, fmt(), FollowConf, FollowPage(), ok() (+3 more)

### Community 63 - "Passer sur un serveur à soi (plus tard)"
Cohesion: 0.25
Nodes (7): Ce qui est déjà prêt, Ce qui ne marchera plus pareil, Ce qui restera lié (et pourquoi), Coûts estimés par mois (ordre de grandeur, prix à vérifier le jour venu), Le serveur visé, Passer sur un serveur à soi (plus tard), Étapes, le jour venu

### Community 64 - "public.health"
Cohesion: 0.16
Nodes (11): engine_runs_started, public.engine_runs, public.ai_spend(), public.profile_reports, public.report_profile(), keep_setting_history, public.health(), public.keep_setting_history() (+3 more)

### Community 68 - "remote.ts"
Cohesion: 0.11
Nodes (26): EMOJIS, FLASHES, PHOTOS, RUBRIC_LIST, RUBRICS, openGift(), readOffline(), saveOffline() (+18 more)

### Community 70 - "0002_roles.sql"
Cohesion: 0.47
Nodes (5): on_auth_user_created, profiles_guard, public.guard_profile(), public.handle_new_user(), public.is_admin()

### Community 72 - "public.app_settings"
Cohesion: 0.08
Nodes (22): public.admin_settings(), public.app_settings, public.handle_new_user(), public.needs_admin(), public.set_setting(), public.set_setting(), public.set_setting(), comments_mode_guard (+14 more)

### Community 73 - "ShareCard.tsx"
Cohesion: 0.16
Nodes (16): Welcome(), Job, plain(), Result, shareArticle(), ShareCardHost(), ShareCardView(), shareLink() (+8 more)

### Community 74 - "notify.ts"
Cohesion: 0.24
Nodes (11): getLocal(), setLocal(), NOTIF, notifBody(), RECAP, notifWanted(), onRecapTap(), parse() (+3 more)

### Community 75 - "src/tdm.ts"
Cohesion: 0.43
Nodes (6): AI_BOTS, aiBotsBlocked(), aiRefusal(), get(), tdmReserved(), b

### Community 76 - "Cost.tsx"
Cohesion: 0.31
Nodes (8): CostEstimate(), EFFORT, estimate(), eur(), fit(), Parts, PRICE, SpendDay

### Community 77 - "offline.native.ts"
Cohesion: 0.60
Nodes (3): file(), readOffline(), saveOffline()

### Community 79 - "public.ab_results"
Cohesion: 0.15
Nodes (13): public.ab_join(), public.ab_results(), public.ab_seen, public.app_config(), public.retention(), visits_device, comments_now, profiles_guard_dates (+5 more)

## Knowledge Gaps
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Api` connect `Api` to `src/App.tsx`, `data.ts`, `admin/src/Premium.tsx`, `Ads.tsx`, `Brand.tsx`, `Algo.tsx`, `admin/src/Badges.tsx`, `Referral.tsx`, `Follow.tsx`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `0015_algorithme.sql` be split into smaller, more focused modules?**
  _Cohesion score 0.11261261261261261 - nodes in this community are weakly interconnected._
- **Why does `auth.users` connect `public` to `0015_algorithme.sql`, `public.health`, `0002_roles.sql`, `public.app_settings`, `public.ad_campaigns`, `public.articles`, `anon`, `0024_sujets_suivis.sql`, `public.engine_status`, `public.profiles`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `src/App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06128364389233954 - nodes in this community are weakly interconnected._
- **Why does `PremiumApi` connect `admin/src/Premium.tsx` to `src/App.tsx`?**
  _High betweenness centrality (0.009) - this node is a cross-community bridge._
- **Should `data.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04038630377524144 - nodes in this community are weakly interconnected._
- **Should `Api` be split into smaller, more focused modules?**
  _Cohesion score 0.03125 - nodes in this community are weakly interconnected._