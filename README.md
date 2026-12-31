
<div align="center">

<img src="assets/logo.png" alt="BW-MD" width="320" />

# BW-MD — Best World WhatsApp Bot

![Node.js](https://img.shields.io/badge/Node.js-20+-brightgreen?style=flat-square&logo=node.js)
![Platform](https://img.shields.io/badge/Platform-WhatsApp-25D366?style=flat-square&logo=whatsapp&logoColor=white)
![Multi-Device](https://img.shields.io/badge/Multi--Device-Supported-blue?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-orange?style=flat-square)
![Status](https://img.shields.io/badge/Status-Active-success?style=flat-square)
![Version](https://img.shields.io/badge/Version-2.0.0-blue?style=flat-square)

**BW-MD — Best World WhatsApp Bot. Fast, powerful, and built for group control, automation, AI chat, media editing, finance tools, and 200+ fun commands.**

<img src="https://raw.githubusercontent.com/darkheart255/Bw-Md/main/bw.jng" width="100%" />

[![Changelog](https://img.shields.io/badge/Changelog-View%20all%20versions-blue?style=for-the-badge)](CHANGELOG.md)

</div>

---

## 📖 About BW-MD

**BW-MD** is a WhatsApp bot you run yourself. It manages groups, automates the boring stuff, protects your chats, tracks your finances, and comes with a big set of utility and fun commands. Built on [Baileys](https://github.com/WhiskeySockets/Baileys) — a fork of the WhatsApp Web API — so it stays connected without constant QR scanning.

Every version and what changed in it lives in the [CHANGELOG](CHANGELOG.md).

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

## ✨ Why BW-MD?

| Feature | Details |
|---|---|
| Multi-device support | No constant QR scanning required |
| Fast and stable | Optimized for continuous uptime |
| Easy deployment | Works on any hosting platform |
| Beginner friendly | Simple setup, clear documentation |
| Highly customizable | Flexible prefix, modes, settings and languages |
| AI-powered | Auto AI chat with Groq/Llama |
| Group protection | Anti-link, anti-badword, anti-group-status, anti-delete, view-once recovery and more |
| Multi-language | 17 languages supported |
| Auto reports | Daily group stats posted to group status |
| **Finance tracker** | **Track income, expenses, budgets, and savings — right inside WhatsApp** |
| **200+ commands** | General, AI, downloads, editing, games, owner tools |

---

## 💰 Finance Tools

BW-MD includes a **complete personal finance tracker** you can use directly in WhatsApp:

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
| `.finance currency <code>` | Set currency (KES, USD, EUR, etc.) |

All data is stored per-chat, per-user — so every member of a group gets their own private ledger.

---

## ⚡ You can link device here.

[GET SESSION ID](Https://bw-pair.onrender.com) 

---

## 🚀 Deploy the Bot

BW-MD can be deployed to **any** of these platforms. Pick one:

### 1️⃣ Heroku

[![DEPLOY ON HEROKU](https://www.herokucdn.com/deploy/button.svg)](https://heroku.com/deploy?template=https://github.com/darkheart255/Bw-Md)

```bash
# Or manually
heroku create bw-md
heroku config:set SESSION=YOUR_SESSION_ID
git push heroku main
```

2️⃣ Replit

[DEPLOY ON REPLIT](https://replit.com/badge/github/darkheart255/Bw-Md)

1. Click the badge → Replit opens with the repo
2. Add SESSION in Secrets
3. Click Run

3️⃣ Koyeb

[DEPLOY ON KOYEB](https://www.koyeb.com/static/images/deploy/button.svg)

1. Click the badge
2. Set SESSION env var
3. Deploy

4️⃣ Railway

[DEPLOY ON RAILWAY](https://railway.app/button.svg)

1. Click the badge
2. Add SESSION variable
3. Deploy

5️⃣ DMLHost

[HOST BY DMLHOST](https://img.shields.io/badge/Deploy%20to-DMLHost-8b5cf6?style=for-the-badge)

1. Create a Node.js panel on DMLHost
2. Upload the repo or clone it
3. Set SESSION in environment variables
4. Start the bot

6️⃣ Any Panel (Pterodactyl / VPS / Bot Panel)

https://img.shields.io/badge/Deploy%20on-Panel-blue?style=for-the-badge&logo=linux

1. Install Node.js 20+
2. Clone repo → git clone [HERE](https://github.com/darkheart255/Bw-Md)
3. npm install
4. Set SESSION in .env
5. npm start

---

🔗 Quick Start

1. Visit [PAIR YOUR HERE](https://bw-pair.onrender.com)
2. Open WhatsApp on your phone
3. Go to Settings → Linked Devices
4. Tap Pair Device and scan or enter the pairing code

Then set your session ID:

```env
SESSION=YOUR_SESSION_ID
```

---

📦 Environment Variables

Create a .env file in the root:

```env
# Required
SESSION=YOUR_SESSION_ID

# Optional
PREFIX=.
OWNER_NUMBER=255726593977
BOT_NAME=BW-MD

# AI (optional, for autoai / gpt / gemini / groq commands)
GROQ_API_KEY=your_groq_key
GEMINI_API_KEY=your_gemini_key

# Heroku deploy (optional)
HEROKU_API_KEY=your_heroku_key
HEROKU_APP_NAME=your_heroku_app

# GitHub repo (optional, for .update)
GITHUB_REPO=darkheart255/Bw-Md
```

---

🎮 Features

Automation

· Auto read messages, auto view status, auto like status
· Custom auto replies, auto AI chat (Groq/Llama), auto bio
· Auto report (daily group stats)

Group protection and moderation

· Anti-link — blocks WhatsApp and external links
· Anti-bad word — deletes/warns/kicks for a bad-word list, extensible per group
· Anti-group status — deletes/warns/kicks non-admins who post a group status
· Anti-bot — detects and removes known bot accounts
· Anti-delete — retrieves deleted messages
· View-once media recovery
· Anti-status mention, anti-foreign, anti-demote and anti-promote
· Welcome and goodbye messages (customizable images/text)
· Auto warn and auto kick system

Useful tools

· Sticker maker (image / video / GIF), QR code generator
· Media downloader (YouTube, TikTok, IG, FB, etc.) with automatic proxy fallback
· Profile and group info commands, CDN upload
· Language switcher (17 languages)

Fun commands

· Random memes, quotes and facts, mini games
· Sports: live scores, fixtures, results and league tables (EPL, La Liga, KPL, NBA and more)
· AI-style chat commands, media editing (brat, trigger, wanted, wasted, etc.)

System controls

· Public / private mode toggle, bot ping and status check
· Restart bot command, menu and help commands
· Time-based greetings, multi-platform update support
· Compact SQLite sessions — one small database file instead of thousands of JSON files

---

🧑‍💻 For Developers

BW-MD runs on Baileys. If you want to build your own bot on the same library, here is the connection setup it uses.

<details>
<summary>Connection example (pairing code)</summary>

```js
import makeWASocket, {
  useMultiFileAuthState,
  Browsers,
  makeCacheableSignalKeyStore,
  DisconnectReason,
} from '@whiskeysockets/baileys';
import pino from 'pino';

const { state, saveCreds } = await useMultiFileAuthState('session');

const sock = makeWASocket({
  auth: {
    creds: state.creds,
    keys: makeCacheableSignalKeyStore(state.keys, pino({ level: 'silent' })),
  },
  logger: pino({ level: 'silent' }),
  browser: Browsers.android('Chrome'),
  syncFullHistory: false,
  markOnlineOnConnect: false,
});

sock.ev.on('creds.update', saveCreds);

sock.ev.on('connection.update', async ({ connection, lastDisconnect, qr }) => {
  if (qr && !state.creds.registered) {
    const code = await sock.requestPairingCode('2547XXXXXXXX');
    console.log('Pairing code:', code);
  }
  if (connection === 'open') console.log('Connected');
  if (connection === 'close') {
    const loggedOut = lastDisconnect?.error?.output?.statusCode === DisconnectReason.loggedOut;
    if (!loggedOut) console.log('Disconnected — reconnecting...');
  }
});
```

</details>

---

⚠️ Safety Notice

Using unofficial WhatsApp APIs may violate WhatsApp's Terms of Service. BW-MD is a self-hosted project. Use it responsibly.

Best practices:

· Use a secondary WhatsApp number, not your primary one
· Enable two-step verification on your account
· Avoid spamming commands or over-automating activity
· Use private mode to reduce visibility and risk

---

🛠 Troubleshooting

Problem Solution
Session expired Re-pair your WhatsApp via the pairing link
Bot not responding Check your server/hosting logs for errors
Ban warning received Reduce automation frequency and switch to private mode
Finance not saving Make sure the bot has write access to the database folder
Deploy fails Check Node.js version (20+) and environment variables

---

🤝 Support

· 👑 Owner: fredi_ezra
· 🌐 Website: [Visit](bw.vercel.app)

· 📦 GitHub: [Account](github.com/darkheart255)

· 📢 Channel: [WhatsApp Channel](https://whatsapp.com/channel/0029Vb9kLkQ3AzNZD7sM4z2i)

· 💬 WhatsApp Support: [Go WhatsApp](wa.me/255726593977)

---

🎓 Credits

Some features were inspired by open-source WhatsApp bot projects, reimplemented in BW-MD style.

---

📄 Disclaimer

All features provided by BW-MD are strictly for educational purposes only.
The developer is not responsible for any misuse, account bans, or violations of WhatsApp's policies that may result from using this bot.

---

<div align="center">

BW-MD

Simple • Powerful • Multi-Device WhatsApp Bot

Built by frediezra

</div>
