<div align="center">

<img src="assets/logo.png" alt="ORBIT DOOM" width="320" />

# ORBIT DOOM — Next-Gen WhatsApp Bot (2027)

![Node.js](https://img.shields.io/badge/Node.js-20+-brightgreen?style=flat-square&logo=node.js)
![Platform](https://img.shields.io/badge/Platform-WhatsApp-25D366?style=flat-square&logo=whatsapp&logoColor=white)
![Multi-Device](https://img.shields.io/badge/Multi--Device-Supported-blue?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-orange?style=flat-square)
![Status](https://img.shields.io/badge/Status-Active-success?style=flat-square)
![Version](https://img.shields.io/badge/Version-2027.1-blueviolet?style=flat-square)

**ORBIT DOOM — Fast, modular, and built for 2027 group control, smart automation, AI chat, media editing, finance tracking, health monitoring, and 200+ commands.**

<img src="https://raw.githubusercontent.com/timothy45-tmd/orbit-doom/main/assets/orbit-banner.png" alt="ORBIT DOOM Banner" width="100%" />

[![Repository](https://img.shields.io/badge/GitHub-timothy45--tmd%2Forbit--doom-181717?style=for-the-badge&logo=github)](https://github.com/timothy45-tmd/orbit-doom)
[![Pair Device](https://img.shields.io/badge/Pair%20Device-orbit--doom.onrender.com-25D366?style=for-the-badge)](https://orbit-doom.onrender.com/)
[![Changelog](https://img.shields.io/badge/Changelog-View%20all%20versions-blue?style=for-the-badge)](CHANGELOG.md)

</div>

---

## 📖 About ORBIT DOOM

**ORBIT DOOM** is a self-hosted 2027 WhatsApp bot built on [Baileys](https://github.com/WhiskeySockets/Baileys). It combines high-speed command routing, resilient session handling, built-in HTTP health checks, modular plugins, finance tracking, and group protection in one clean runtime.

Every release and migration note lives in [CHANGELOG.md](CHANGELOG.md). Source code: [https://github.com/timothy45-tmd/orbit-doom](https://github.com/timothy45-tmd/orbit-doom).

<details>
<summary>Read this README in your language</summary>

This README is in English by default. Full translations live in the [`Langs/`](Langs) folder:

| Language | Link |
|---|---|
| Swahili | [Read the Swahili (Kiswahili) README](Langs/sw.md) |
| Spanish | [Read the Spanish (Español) README](Langs/es.md) |
| French | [Read the French (Français) README](Langs/fr.md) |
| German | [Read the German (Deutsch) README](Langs/de.md) |
| Portuguese | [Read the Portuguese (Português) README](Langs/pt.md) |
| Arabic | [Read the Arabic (العربية) README](Langs/ar.md) |
| Hindi | [Read the Hindi (हिन्दी) README](Langs/hi.md) |
| Chinese | [Read the Chinese (中文) README](Langs/zh.md) |
| Japanese | [Read the Japanese (日本語) README](Langs/ja.md) |
| Korean | [Read the Korean (한국어) README](Langs/ko.md) |
| Russian | [Read the Russian (Русский) README](Langs/ru.md) |
| Turkish | [Read the Turkish (Türkçe) README](Langs/tr.md) |
| Indonesian | [Read the Indonesian (Bahasa Indonesia) README](Langs/id.md) |
| Hausa | [Read the Hausa README](Langs/ha.md) |
| Yoruba | [Read the Yoruba (Yorùbá) README](Langs/yo.md) |
| Amharic | [Read the Amharic (አማርኛ) README](Langs/am.md) |

Change the bot's reply language anytime with: `.language <code>` (owner only)

</details>

---

## ✨ Why ORBIT DOOM?

| Feature | Details |
|---|---|
| Multi-device support | No constant QR scanning; supports pairing codes and session restore |
| Built-in health server | `/health` and `/metrics` endpoints for uptime monitors and Render |
| Smart auto-reconnect | Exponential backoff and socket recovery on network drops |
| Plugin architecture | Drop-in command modules with optional hot-reload |
| Anti-spam & rate limits | Per-user and per-group cooldowns to protect accounts |
| AI-powered | Auto AI chat with Groq/Llama, Gemini, and contextual replies |
| Group protection | Anti-link, anti-badword, anti-group-status, anti-delete, view-once recovery |
| Multi-language | 17 languages supported |
| Auto reports | Scheduled group activity summaries and alerts |
| **Finance tracker** | **Track income, expenses, budgets, and savings right inside WhatsApp** |
| **200+ commands** | General, AI, downloads, media editing, games, and owner tools |

---

## 💰 Finance Tools

ORBIT DOOM includes a **per-chat, per-user personal finance ledger** directly inside WhatsApp:

| Command | What it does |
|---|---|
| `.finance` | Show the finance menu and current balance |
| `.income <amount> <description>` | Record income |
| `.expense <amount> <description>` | Record an expense |
| `.balance` | Show current balance |
| `.budget <amount>` | Set monthly budget |
| `.savings <amount>` | Record savings |
| `.finance report` | Weekly / monthly summary |
| `.finance history` | Last 20 transactions |
| `.finance reset` | Clear all finance data |
| `.finance currency <code>` | Set currency (`TZS`, `KES`, `USD`, `EUR`, etc.) |

---

## ⚡ Link Your Device (Pair Portal)

**[OPEN ORBIT DOOM PAIR PORTAL](https://orbit-doom.onrender.com/)**

---

## 🚀 Deploy the Bot

Pick any deployment target below:

### 1️⃣ Render (Recommended)

1. Fork or clone [https://github.com/timothy45-tmd/orbit-doom](https://github.com/timothy45-tmd/orbit-doom)
2. Create a Web Service on Render with build command `npm install` and start command `npm start`
3. Add `SESSION_ID` in Environment Variables
4. Point UptimeRobot / Better Stack to `https://<your-service>.onrender.com/health`

### 2️⃣ Heroku

[![DEPLOY ON HEROKU](https://www.herokucdn.com/deploy/button.svg)](https://heroku.com/deploy?template=https://github.com/timothy45-tmd/orbit-doom)

```bash
heroku create orbit-doom
heroku config:set SESSION_ID=YOUR_SESSION_ID
git push heroku main
