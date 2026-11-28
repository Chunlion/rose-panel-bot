<div align="center">

<img src="docs/assets/banner.svg" alt="RosePanel Bot Banner" width="100%" />

<br />

[![Release](https://flat.badgen.net/github/tag/mango0114/rose-panel-bot?color=A32952&label=Release)](https://github.com/mango0114/rose-panel-bot/releases)
[![Stars](https://flat.badgen.net/github/stars/mango0114/rose-panel-bot?color=E56B92&label=Stars)](https://github.com/mango0114/rose-panel-bot/stargazers)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-%40Rose202__bot-C93B6B?logo=telegram&logoColor=white&style=flat-square)](https://t.me/Rose202_bot)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?logo=cloudflare&logoColor=white&style=flat-square)](https://workers.cloudflare.com/)
[![Telegram Mini App](https://img.shields.io/badge/Telegram-Mini%20App-26A5E4?logo=telegram&logoColor=white&style=flat-square)](https://core.telegram.org/bots/webapps)
[![License: MIT](https://img.shields.io/badge/License-MIT-A32952?style=flat-square)](LICENSE)

<p>
  <a href="README.md">🇨🇳 简体中文</a> ·
  <b>🇺🇸 English</b> ·
  <a href="docs/SETUP_GUIDE.md">🐣 Beginner Guide (ZH)</a> ·
  <a href="AGENTS.md">🤖 AI Auto-Deploy</a> ·
  <a href="CHANGELOG.md">📋 Changelog</a> ·
  <a href="https://t.me/Rose202_bot">💬 Live Demo</a> ·
  <a href="#sponsor">🧧 Sponsors</a>
</p>

<sub><b>Zero-group Anti-Spam Telegram PM Bot where you chat, view stickers & send photos right inside the panel</b> — 5-Layer Shield + 5 Verification Modes (incl. Zero-Key Self-Hosted Curve Drag) · +400% Faster In-Panel Chat Sync + Full-History Pagination & Search on Cloudflare D1 · In-Panel Mini Vinyl Turntable (Auto >20MB Lossless DM Routing) & Optional Pixel Pets · Liquid-Glass Dock · <b>0.2-Second Personal Panel</b>, responsive across Phones, Foldables, Tablets & Desktop on Cloudflare Workers Free Tier</sub>

</div>

> - **🔄 Fork First for 1-Click Updates (Important)**: **Always click `Fork` at the top right before importing into Cloudflare Workers** — only Fork-based deployments support **1-click in-panel Fork sync updates** (100% KV data preserved). Release checks work for every deployment, but standalone copies have no GitHub `Sync fork` and must merge upstream manually (see the guide's FAQ).
> - **🔒 Zero Data Collection Promise**: Zero third-party relays — your Bot Token, config, sites, and visitor archive live **100% inside your own Cloudflare Workers & KV / D1** (external calls occur only when enabled for read-only CAS, CF Turnstile, or public GitHub Release checks).
> - **🧭 Quick Links**: [🎒 4 Things Ready in 1 Min & Fast Deploy](#deploy) · [🔄 Safe Upgrade Guide](#upgrade) · [🐣 Beginner Guide (ZH)](docs/SETUP_GUIDE.md)

---

## <img src="docs/assets/stickers/mail.webp" width="24" height="24" align="absmiddle" /> Live Motion Showcase

### 1 · Direct In-Panel Chat & Phone Album Photo Replies

<div align="center">
  <img src="docs/assets/demo-chat.webp" alt="Direct in-panel chat, album photo upload, and Forum Topic sync" width="94%" />
</div>

- Tap **`💬 聊过` (Chat)** on any visitor card to browse history, **type text, pick any photo from your phone album (JPG / PNG / WebP / GIF, up to 10 MB), view signed static/video/Lottie stickers directly inside the chat, and recall messages in 1 tap**; binding Cloudflare D1 accelerates sync by +400% and unlocks unlimited pagination & full-history search.
- **Works out-of-the-box without a group**: set `ADMIN_IDS` for Bot DM direct push (quote-reply to respond), or send `/bind` in a private Topics group anytime to switch into per-visitor Forum Topics (`/del` recalls from topics); **syncs emoji reactions bidirectionally**, while photos & links auto-archive by sender (`Visitor` / `Me`).

### 2 · First-Time Stranger `/start` Sticker Quiz (Auto-Switch on Wrong Tap)

<div align="center">
  <img src="docs/assets/demo-verify.webp" alt="Stranger /start animated sticker verification, wrong-answer quiz switch, and auto-reply" width="94%" />
</div>

- Saving your welcome text auto-syncs Telegram's pre-Start intro box; strangers tapping **Start** (`/start`) get challenged immediately — send `/add` in PM (or pull any sticker pack inside Settings) to turn **static or animated stickers** into visual quizzes in 3 seconds;
- **Reshuffle on error**: multi-quiz banks immediately switch to another sticker (single-quiz banks re-randomize button order) with a script-trap decoy; passing grants 1–3650 days of direct PM access with optional **busy/offline auto-reply & up to 50 keyword rules**.

---

## <img src="docs/assets/stickers/rose.webp" width="24" height="24" align="absmiddle" /> 5-Layer Anti-Spam Architecture & 5 Verification Modes

<div align="center">
  <img src="docs/assets/shield-5layers-en.png" alt="RosePanel 5-Layer Anti-Spam Shield Mindmap: CAS Blacklist, Risk & De-Obfuscation, 5 Verification Modes + Honeypot, New-Visitor Probation & Review Queue, Post-Send Edit Guard" width="100%" />
  <br /><br />
  <img src="docs/assets/duo/showcase-curve-verify.webp" alt="v2.3.0 Self-Hosted Broken-Curve Drag-to-Connect CAPTCHA: Light & Dark Verified Preview" width="88%" />
</div>

Switch anytime inside **⚙️ Settings → 防骚扰验证 (Anti-Spam Verification)** (or disable verification for direct forwarding), with visual controls for **Zero-Key High-Risk Auto-Escalation**, **New Visitor Probation** (holds links, `@username` mentions, contact info, or forwarded messages from newly verified visitors for silent admin approval/ban with domain allowlists and ordered replay — zero message loss) and **6 grouped ad-phrase blocked keyword presets** (all off by default, toggle per phrase or add by group):

| Mode | Experience & Mechanism | Anti-Abuse Protection |
| :--- | :--- | :--- |
| **〰️ Broken-Curve Drag (Zero-Key High Defense)** | 100% self-hosted on Workers with zero external APIs/keys: dynamically renders 1.5× Retina indexed PNGs of a multi-bend broken curve & draggable missing segment (auto thumb-lift on touch). **Auto-triggers on high-risk spam whenever Turnstile keys are not set** | Same-color/width decoy broken arcs + server-only target coordinates + server-side elapsed timing & drag sanity checks; D1 (`DB`) enforces strict cross-isolate atomic single-use nonces & failure budgets (KV-only is best-effort per-isolate) |
| **🎭 Custom Sticker Quiz (Recommended)** | Use `/add` or the in-panel sticker pack picker to turn animated/static stickers into visual quizzes — **1s for humans** | Reshuffle on error (switches stickers in multi-quiz banks, re-randomizes button positions in single-quiz banks); auto-cleans sticker + honeypot & cooldown |
| **🎯 Emoji Odd-One-Out / Pick (Default)** | 3×3 pure-icon inline grid alternating odd-one-out and semantic pick — **zero latency** | Reshuffles on first mistake; consecutive failures trigger silent cooldown (configurable) |
| **📝 Local Quiz** | 2×2 local commonsense buttons, zero external calls | New question with reshuffled options on error + honeypot + silent cooldown |
| **🛡️ CF Turnstile Strict Mode** | 1-tap escalation during raids; native Cloudflare Turnstile inside Telegram WebApp with server-side `siteverify` | Auto-falls back to self-hosted Broken-Curve Drag if Turnstile keys aren't set |

- **Security & Performance**: Full Telegram `initData` HMAC-SHA256 verification; `<0.1ms` in-memory admin auth + single-key overview cache (2 KV reads, 0 `KV.list` on normal load); `BOT_TOKEN` never touches the frontend.

---

## <img src="docs/assets/stickers/sparkle.webp" width="24" height="24" align="absmiddle" /> Personal Panel, Portable Playlist & Multi-Screen Split View

### 3 · 0.2-Second Personal Panel & Stepless Pixel Day/Night Slider

<div align="center">
  <img src="docs/assets/demo-panel.webp" alt="Rose Porcelain Personal Panel, In-Panel Vinyl Turntable, Stepless Day/Night Slider & Multi-Protocol Server Probe" width="94%" />
</div>

- **5 Porcelain Palettes + Stepless Day/Night Dimming**: scrub the top pixel-bunny slider smoothly anywhere from Daylight to Dusk and Midnight across 5 low-saturation themes (Rose / Ocean / Celadon / Lavender / Mono) with a liquid-glass dock; includes `/set` animated sticker emblems, 12 built-in animated scene statuses (no TG Premium needed), and 4 optional pixel pets (off by default).
- **Multi-Protocol Server Probe & Dual-Layer Sites**: pluggable **Komari (with per-line latency & packet loss) / Nezha (v1·v0) / NodeGet / Generic JSON** monitoring (with optional offline/resource alerts, off by default) + **Public / 🔒 Private** bookmarks, QR share posters, `src_` attribution, and monthly unique visitor stats.

### 4 · Zero-Command Portable Playlist: Forward Songs → Auto-Organized Card & Native Playback

<div align="center">
  <img src="docs/assets/demo-music.webp" alt="Zero-command audio forwarding to card playlist, in-panel turntable playback, and native sendAudio delivery" width="94%" />
</div>

- **Forward anywhere, auto-organized**: forward any native Telegram audio (channels, groups, music bots, multi-select supported) directly to your bot to populate **"🎵 Recently Listening"** (auto-hidden when empty). Includes an independently toggleable **Mini Vinyl Turntable** (streams ≤20MB tracks continuously across tabs; auto-routes >20MB lossless files to zero-egress Bot DM via `sendAudio`).

### 5 · Responsive Dual-Column Layout Across Foldables, Tablets & Desktop

Automatically expands on unfolded foldables (such as iPhone Duo), iPads, and desktop screens — replacing narrow 520px margins with dual-column cards, Visitors Split View, 2-column Probe/Sites grids, and iPadOS sidebar Settings.

<div align="center">
  <img src="docs/assets/duo/duo-before-after.webp" alt="Foldable and wide-screen Before vs After dual-column adaptation with mini vinyl turntable and liquid-glass dock" width="96%" />
</div>

<details>
<summary><b>📱 Expand Full Visual Gallery (Wide-Screen Shield / Probe / Themes / QR Posters / 4-Tab Mobile)</b></summary>

<br />
<div align="center">
  <p><b>🛡️ Anti-Spam Suite: Sticker Quiz Bank · 5-Layer Shield · 6 Keyword Presets & Visitors Split View</b></p>
  <img src="docs/assets/duo/duo-shield-all.webp" alt="Anti-Spam Suite: Sticker Quiz Bank, 5-Layer Shield, 6 Keyword Presets and Visitors Split View" width="96%" />
  <br /><br />
  <p><b>📡 2-Column Multi-Line Probe & Stepless Draggable Day/Night Slider</b></p>
  <img src="docs/assets/duo/duo-probe-daynight.webp" alt="2-Column Multi-Line Probe and Midnight Sites with Draggable Day/Night Slider" width="96%" />
  <br /><br />
  <p><b>🎨 5 Porcelain Palettes · Turntable & Optional Pixel Pets · 12 Animated Statuses & D1 Sync</b></p>
  <img src="docs/assets/duo/duo-visuals-details.webp" alt="5 Porcelain Palettes, Turntable & Pixel Pets, 12 Animated Statuses and D1 1-Click Sync" width="96%" />
  <br /><br />
  <p><b>🪪 Light & Dark QR Share Posters · Custom Sticker Emblems · In-Panel 1-Click Fork Sync</b></p>
  <img src="docs/assets/showcase-share.png" alt="Light and dark rose-porcelain QR card share posters" width="96%" />
  <br /><br />
  <img src="docs/assets/showcase-badges.png" alt="Custom sticker emblem on Personal Card and animated status presets" width="96%" />
  <br /><br />
  <img src="docs/assets/showcase-updater.png" alt="In-panel update check, feedback entry, and one-click Fork sync" width="96%" />
  <br /><br />
  <p><b>📱 Mobile 4-Tab Gallery (Card · Sites · Probe · Dark Theme & Media Archive)</b></p>
  <img src="docs/assets/preview-row1.png" alt="1 Personal Card & Contact Etiquette · 2 Public & Private Sites" width="96%" />
  <br /><br />
  <img src="docs/assets/preview-row2.png" alt="3 Multi-Protocol Server Probe · 4 Visitors & 5-Layer Anti-Spam Shield" width="96%" />
  <br /><br />
  <img src="docs/assets/preview-row3.png" alt="Dark Rose-Obsidian Theme & Exchanged Photos Gallery" width="96%" />
</div>
</details>

> **🚀 Ready to deploy your own for free on Cloudflare?** → **[Grab the 4 items in 1 min & go live in 4 steps](#deploy)**

---

## <img src="docs/assets/stickers/tulip.webp" width="22" height="22" align="absmiddle" /> Modular Add-Ons

Unused modules stay completely hidden and add zero overhead:

| Module | Default | Activation | Notes |
| :--- | :---: | :--- | :--- |
| **🪪 Personal Card + 🌐 Public/Private Sites** | Core | `BOT_TOKEN` + `TOPIC_MAP` KV | 0.2s panel with 5 palettes & frosted glass dock, pixel Day/Night slider, animated emblems, 1-tap scene statuses (12 built-in animated stickers), **zero-command forwarded audio playlist (`sendAudio` zero-egress delivery, auto-hidden when empty)**, dual-layer sites, shareable QR poster, Open Graph previews, `src_<channel>` referral tracking, and per-user monthly visitor counts (admin-only by default) |
| **👤 Bidirectional PM Bot + 5-Layer Shield** | Optional | Works with `ADMIN_IDS` (Bot DM push), or `/bind` in a Topics group (optional, recommended for high volume) | Ready out-of-the-box via Bot DM push (quote-reply to respond), direct in-panel chat/photos & signed sticker rendering (+400% faster chat sync, unlimited pagination & full-history search on D1), awaiting-reply tracking, bidirectional emoji reaction sync, archive, CAS + sticker quizzes + probation review; `/bind` switches automatically to per-visitor Forum Topics |
| **📡 Pluggable Server Probe** | Optional | Pick provider & URL in Mini App | **Komari / Nezha (v1·v0) / NodeGet / Generic JSON**; per-line **latency & packet loss display** (requires configuring Ping Tasks in the Komari dashboard; currently Komari-only), Admin-Only toggle & optional offline/resource alerts (off by default) |
| **🛡️ CF Turnstile Strict Mode** | Optional | `TURNSTILE_SITE_KEY` & `SECRET` | Auto-escalates high-risk ads or toggle manually in Settings |
| **🌸 Group Check-in, Points & Badges** | Optional | `ENABLE_CHECKIN="true"` or in-app switch | Off by default for personal cards; 1-click on for group communities |

---

<a id="deploy"></a>
## <img src="docs/assets/stickers/comet.webp" width="22" height="22" align="absmiddle" /> Fast Deployment (Free on Cloudflare)

> **🐣 First Telegram bot?** Grab the 4 items below first, then follow the 4 steps (around **10–20 minutes** from scratch, or check the **[Beginner Guide (ZH)](docs/SETUP_GUIDE.md)**).

### <img src="docs/assets/stickers/bag.webp" width="20" height="20" align="absmiddle" /> Before You Start: 4 Values Ready in 1 Minute (Everything Else Auto-Provisions)

| Item | Cloudflare Type | Where to Get It | ⚠️ Watch Out |
| :--- | :---: | :--- | :--- |
| **`BOT_TOKEN`** | **Secret** | Open **[@BotFather](https://t.me/BotFather)** on Telegram → send `/newbot` (or `/mybots → API Token`) | **Never share publicly or commit to GitHub** |
| **`BOT_USERNAME`** | **Text** | The bot username you just chose in `@BotFather` (ends with `bot`, e.g. `my_rose_bot`) | **Omit the leading `@`** |
| **`ADMIN_IDS`** | **Text** | Open **[@userinfobot](https://t.me/userinfobot)** → tap **Start**, copy the **numeric `Id`** | Use **your personal** numeric ID (not the bot's); **must be Text, not Secret** or ⚙️ Settings won't appear |
| **`WEBHOOK_SECRET`** | **Secret** | **No dashboard lookup needed — make up any password yourself** (e.g. `rose2026pass`) | Use **letters, digits, `-`, `_` only** (no spaces or `& ? #`); needed for `/setup` in Step 4 |

### Option 1: Fork + Cloudflare Web Deploy (Recommended ★ · 4 Steps)

1. **Fork first**: Click **Fork** at the top right to copy `rose-panel-bot` into your GitHub account (**⚠️ always Fork first** — only Forks support 1-click in-panel updates).
2. **Import into Cloudflare**: Open Cloudflare Dashboard → **Workers & Pages → Create → Workers → Import a repository**, pick your fork, keep **Build command** `npm run build` and **Deploy command** `npx wrangler deploy`, then click **Save and Deploy** (**first deploy auto-creates `TOPIC_MAP` KV and the `rose-panel-bot` D1 database**).
3. **Add the 4 variables**: Go to Worker **Settings → Variables & Bindings**, add the 4 items from the table above with their exact **Secret / Text** types, and click **Deploy / Save**.
4. **Activate via `/setup`**: Open once in your browser:
   ```text
   https://<your-worker-domain>/setup?secret=<YOUR_WEBHOOK_SECRET>
   ```
   Once you see **`"ok": true`**, you're **🎉 live!** Send `/start` to your bot in Telegram PM to enable zero-group DM push and open your personal panel from the bottom-left button.

<details>
<summary><b>✨ Optional Next Steps (/newapp Direct Links · /bind Topics Group · Manual D1 Binding · Multi-Instance Note)</b></summary>

- **Direct-link Mini App for QR posters & group buttons (Recommended)**: Send `/newapp` to `@BotFather` with URL `https://<your-worker-domain>/` and short name `panel`, then add Text variable `APP_SHORT_NAME = panel`.
- **Per-visitor Forum Topics (Optional, great for high volume)**: Create a private group with **Topics** enabled → add the bot as Admin (*Manage Topics* + *Delete Messages*) → send **`/bind`** inside the group to auto-switch (send `/unbind` anytime to return to DM push).
- **Migrating from another TG PM bot (e.g. `nfd` / `telegram_private_chatbot`)**: No need to create a new bot or group — deploy a new Worker (keep the old one for rollback), reuse your existing `BOT_TOKEN` / `ADMIN_IDS` with a new `WEBHOOK_SECRET`, visit `/setup`, and send `/bind` in your existing Topics group (`telegram_private_chatbot` users can also bind their existing `TOPIC_MAP` KV to keep bans and topic mappings).
- **Missing `DB` binding?** Wrangler v4 auto-provisions it by default; if `DB` is absent, see [manual D1 binding steps](docs/SETUP_GUIDE.md#d1-storage) (or keep running seamlessly on KV).
- **⚠️ Multiple instances on one Cloudflare account**: When `database_id` is omitted, Wrangler matches D1 databases by `database_name`. If you deploy a 2nd instance on the same Cloudflare account, change `database_name` in its `wrangler.toml` (e.g. `rose-panel-bot-2`) so instances don't share one database.
- **Why Fork instead of a 1-click template button?** Standalone template copies aren't GitHub Forks, so GitHub `Sync fork` and in-panel 1-click Fork sync won't work on them.
</details>

### Option 2: AI-Guided Modular Deploy (Antigravity / Claude Code / Codex / Cursor)

Open this repository (includes [AGENTS.md](AGENTS.md)) and ask your AI assistant:

```text
Read AGENTS.md in this repo, ask me which modules I want (or if I prefer a lightweight install), and guide me through deploying RosePanel Bot.
```

### Option 3: 5-Line Terminal Quickstart (macOS / Windows / Linux — Zero Dashboard Clicking)

```bash
# 1. Clone & install dependencies (Node.js 20+)
git clone https://github.com/mango0114/rose-panel-bot.git && cd rose-panel-bot && npm ci

# 2. Login & deploy (Wrangler v4 auto-provisions TOPIC_MAP KV and rose-panel-bot D1 DB)
npx wrangler login
npm run build && npx wrangler deploy --var ADMIN_IDS:YOUR_NUMERIC_UID --var BOT_USERNAME:YOUR_BOT_USERNAME

# 3. Set the 2 secrets interactively
npx wrangler secret put BOT_TOKEN && npx wrangler secret put WEBHOOK_SECRET

# 4. Register webhook & bot menu (expect {"ok":true,...}; then send /bind in your Topics group)
curl -s "https://<your-worker-domain>/setup?secret=<YOUR_WEBHOOK_SECRET>"
```

<details>
<summary><b>🛠️ Expand Windows / macOS Git & Node.js Install Commands</b></summary>

- **Windows (PowerShell)**: `winget install --id Git.Git -e && winget install --id OpenJS.NodeJS.LTS -e`
- **macOS (Terminal)**: `brew install git node`
</details>

### Option 4: Linux VPS / Docker / Self-Hosted

<details>
<summary><b>🐧 Expand Linux Prerequisites, Headless Deploy, Docker & Self-Hosted Caddy Guide</b></summary>

#### 1. Install Git & Node.js 22
- **Debian / Ubuntu**: `sudo apt update && sudo apt install -y curl git ca-certificates && curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash - && sudo apt install -y nodejs`
- **CentOS / Rocky / Alma**: `sudo dnf install -y curl git && curl -fsSL https://rpm.nodesource.com/setup_22.x | sudo bash - && sudo dnf install -y nodejs`
- **Arch**: `sudo pacman -Syu --noconfirm git nodejs npm` | **Alpine**: `apk add --no-cache git nodejs npm`

#### 2. Headless VPS Deploy to Cloudflare Workers
```bash
git clone https://github.com/mango0114/rose-panel-bot.git && cd rose-panel-bot && npm ci
export CLOUDFLARE_API_TOKEN="YOUR_CLOUDFLARE_API_TOKEN"
npm run build && npx wrangler deploy --var ADMIN_IDS:YOUR_NUMERIC_UID --var BOT_USERNAME:YOUR_BOT_USERNAME
echo "YOUR_BOT_TOKEN" | npx wrangler secret put BOT_TOKEN
echo "YOUR_RANDOM_SECRET" | npx wrangler secret put WEBHOOK_SECRET
curl -s "https://<your-worker-domain>/setup?secret=<YOUR_RANDOM_SECRET>"
```

#### 3. One-Line Docker Deploy
```bash
git clone https://github.com/mango0114/rose-panel-bot.git && cd rose-panel-bot
docker run --rm -it -v "$PWD":/app -w /app -e CLOUDFLARE_API_TOKEN="YOUR_API_TOKEN" node:22-alpine \
  sh -c "npm ci && npm run build && npx wrangler deploy --var ADMIN_IDS:YOUR_NUMERIC_UID --var BOT_USERNAME:YOUR_BOT_USERNAME"
```

#### 4. Self-Host on Your Own VPS (with Caddy HTTPS)
```bash
npm ci && npm run build && cp .dev.vars.example .dev.vars
# Edit .dev.vars with your real credentials (keep DEV_PREVIEW="false" in production)
npx wrangler dev --ip 127.0.0.1 --port 8787 --persist-to ./.wrangler/state --show-interactive-dev-session=false
```
Then reverse-proxy `127.0.0.1:8787` with Caddy for automatic HTTPS.
</details>

---

<a id="upgrade"></a>
## <img src="docs/assets/stickers/butterfly.webp" width="22" height="22" align="absmiddle" /> Upgrading Existing Deployments (KV Data Preserved & Auto-Migrated to D1)

> **✅ KV data is 100% preserved!** Upgrading only replaces Worker code (`wrangler.toml` enables `keep_vars = true` so plain-text vars stay safe across deploys). Your card, sites, probe, visitors, and group binding stay **100% intact** in KV; once D1 (`DB`) is bound, visitor chat history migrates automatically on demand (or via 1-click batch migration in **⚙️ Settings → 版本更新 → 数据存储**), and deployments without `DB` continue using KV seamlessly.  
> **⚠️ Two reminders**: (1) Do not create a new Worker or re-click a 1-click deploy button; (2) if running **2+ instances on the same Cloudflare account**, give each repo a unique `database_name` in `wrangler.toml` (e.g. `rose-panel-bot-2`) so they don't share one D1 database.

- **🔀 GitHub Fork Users (Easiest)**: Open **⚙️ Settings → 版本更新** in the Mini App, tap **检查新版本**; after filling **我 Fork 的 GitHub 仓库** (your fork's repo, e.g. `yourname/rose-panel-bot`), use **前往我的 Fork 点 Sync fork** (no token needed), or add a single-repo Fine-grained Token and tap **一键同步 Fork 并触发云端更新** — Cloudflare rebuilds in ~30s.
- **🤖 Standalone Repo / AI Users**: Send this prompt to your AI assistant:
  ```text
  Read AGENTS.md from https://github.com/mango0114/rose-panel-bot and upgrade my existing RosePanel Bot deployment by merging upstream into my GitHub repo and pushing so Cloudflare rebuilds automatically. Do NOT create a new Worker, KV, or Bot; if deploying via wrangler, verify the Worker name and KV ID match my existing ones and pass --keep-vars.
  ```
- **💻 Local CLI Users**: Run `git pull && npm ci && npm run build && npx wrangler deploy --keep-vars`.

---

## <img src="docs/assets/stickers/lock.webp" width="22" height="22" align="absmiddle" /> Environment Variables

| Variable | Type | Required | Description |
| :--- | :--- | :---: | :--- |
| `TOPIC_MAP` | KV Binding | ✅ | Persists panel config, sites, visitor profiles/verification, and check-in data (plus chat history when `DB` is unbound) |
| `DB` | D1 Binding | Recommended | Cloudflare D1 database (`rose-panel-bot`) for unlimited visitor chat history & message maps with minimal KV writes (auto-initializes tables & migrates KV history; falls back to KV when unbound) |
| `BOT_TOKEN` | Secret | ✅ | Telegram Bot Token from `@BotFather` |
| `ADMIN_IDS` | Text | ✅ | Admin numeric Telegram UID(s), comma-separated (`<0.1ms` in-memory auth) |
| `WEBHOOK_SECRET` | Secret | ✅ | Random secret protecting `/`, `/webhook`, and `/setup` |
| `BOT_USERNAME` | Text | Recommended | Bot username without `@` |
| `APP_SHORT_NAME` | Text | Recommended | Mini App short name from BotFather `/newapp` (e.g. `panel`) |
| `SUPERGROUP_ID` | Text | Optional | Forum Topics group ID (**optional**: without a bound group, `ADMIN_IDS` automatically enables Bot DM push; send `/bind` inside a Topics group anytime to switch. Extra 1–3 KV writes per visitor message apply only in pure-KV mode without D1) |
| `TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET` | Text / Secret | Optional | Required only for Cloudflare Turnstile strict verification |
| `PROBE_PROVIDER` | Text | Optional | `komari` (default) / `nezha` / `nodeget` / `json` |
| `PROBE_URL` / `PROBE_API_KEY` | Text / Secret | Optional | Probe URL & credential (`KOMARI_URL` / `KOMARI_API_KEY` still supported; also configurable in Mini App) |

---

## <img src="docs/assets/stickers/ok.webp" width="22" height="22" align="absmiddle" /> Commands

- **General**: `/start` · `/panel` · `/me` · `/checkin` (group mode) · `/rank` (group mode)
- **Admin PM**: `/set` (animated sticker emblem) · `/add` (add sticker quiz) · `/resetbadge` · `/cancel`; in DM push mode, quote-replying a pushed message also supports `/del` `/info` `/ban` `/unban` `/trust` `/reset` `/close` `/open`
- **Inside Forum Topics (Optional)**: `/bind` (auto-switch to Topics) · `/unbind` (fall back to DM push) · `/del` (reply to recall) · `/info` · `/ban` · `/unban` · `/trust` · `/reset` · `/close` · `/open`

---

## <img src="docs/assets/stickers/hug.webp" width="22" height="22" align="absmiddle" /> Credits & Tech Stack

- Protocol & Ecosystem: [Komari Monitor](https://github.com/komari-monitor/komari) · [Combot Anti-Spam (CAS)](https://cas.chat/) · [jikssha/telegram_private_chatbot](https://github.com/jikssha/telegram_private_chatbot)
- Community & Acknowledgements: [LINUX DO](https://linux.do/) · [NodeSeek](https://www.nodeseek.com/)
- Open-Source Stack: [Cloudflare Workers](https://workers.cloudflare.com/) · [Telegram Mini Apps](https://core.telegram.org/bots/webapps) · [React](https://react.dev/) · [Vite](https://vitejs.dev/) · [Lucide Icons](https://lucide.dev/) · [lottie-web](https://github.com/airbnb/lottie-web)

---

## <img src="docs/assets/stickers/flower.webp" width="22" height="22" align="absmiddle" /> Feedback

Found a bug, have a deployment question, or want to suggest an improvement? Feel free to open an issue via **[GitHub Issues](https://github.com/mango0114/rose-panel-bot/issues/new/choose)** (choose between Bug Report, Feature Request, or Usage Feedback — please never paste secrets like `BOT_TOKEN` or `WEBHOOK_SECRET`).

---

<a id="sponsor"></a>
## <img src="docs/assets/stickers/heart.webp" width="24" height="24" align="absmiddle" /> Support & Sponsors

RosePanel Bot is 100% free & MIT open-source with zero paywalls and zero data collection. If it saves you from Telegram spam or makes your personal profile shine, feel free to support ongoing development ☕✨

- **Live Demo & Contact**: 👉 **[@Rose202_bot](https://t.me/Rose202_bot)**
- **Sponsor via Alipay Password Red Packet (Privacy-Friendly)**: Create an Alipay password red packet of any amount and send the code + your desired display name & note (or anonymous) to **[@Rose202_bot](https://t.me/Rose202_bot)** after passing verification.

### 🏆 Sponsors Wall

<details open>
<summary><b>View Sponsors Wall (Thank you to every supporter 🌸)</b></summary>

| # | Sponsor | Amount | Note |
| :---: | :---: | :---: | :--- |
| 1 | Anonymous | ¥6.66 | 机器人很好用，感谢 (The bot works great, thanks!) |

</details>

---

## <img src="docs/assets/stickers/star.webp" width="22" height="22" align="absmiddle" /> Star History

<a href="https://www.star-history.com/#mango0114/rose-panel-bot&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=mango0114/rose-panel-bot&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=mango0114/rose-panel-bot&type=Date" />
   <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=mango0114/rose-panel-bot&type=Date" width="100%" />
 </picture>
</a>

---

<div align="center">
  <br />
  <img src="docs/assets/stickers/star.webp" width="20" height="20" align="absmiddle" /> <b>If you find RosePanel Bot useful, please consider giving it a Star!</b> <img src="docs/assets/stickers/sakura.webp" width="20" height="20" align="absmiddle" /><br /><br />
  <sub>MIT License © 2026 <a href="https://github.com/mango0114">mango0114</a></sub>
</div>
