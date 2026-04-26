# BotrosDev — Sofyan Botros · Personal Portfolio

> QML Developer · Linux Nerd · Founder of Mumble Academy · Building MumbleOS

Live site → **[botrosdev.github.io](https://botrosdev.github.io)**

---

## ✨ Features

- 🖥️ Animated typewriter terminal hero (`cat whoami.json`)
- 🌑 Deep-space dark theme with glowing grid overlay & floating particles
- 🧭 Sticky glassmorphism navbar with mobile hamburger menu
- 📖 About, Projects, Academy, Games & Contact sections
- 🎞️ Scroll-triggered fade-in animations on every section
- ⚡ Single-file production build (no CDN dependencies)
- 📱 Fully responsive across all screen sizes

## 🛠️ Tech Stack

| Tool | Version |
|---|---|
| React | 19 |
| TypeScript | 5 |
| Vite | 7 |
| Tailwind CSS | 4 |
| vite-plugin-singlefile | latest |

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org) v18 or higher
- npm (comes with Node.js)

### Install & run locally

```bash
# 1. Clone the repo
git clone https://github.com/BotrosDev/BotrosDev.github.io.git
cd BotrosDev.github.io

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Then open **http://localhost:5173** in your browser.

### Build for production

```bash
npm run build
```

Output is a single self-contained `dist/index.html` — no server needed.

---

## 🌐 Deploying to GitHub Pages

This repo is set up with **GitHub Actions** for zero-effort automatic deployment.

### One-time setup

1. Push this repo to GitHub (repo name: `BotrosDev.github.io` for a user site, or any name for a project site)
2. Go to your repo → **Settings** → **Pages**
3. Under **Source**, select **GitHub Actions**
4. That's it! ✅

Every push to `main` will automatically build and deploy the site.
You can also trigger a deploy manually from the **Actions** tab → **Deploy to GitHub Pages** → **Run workflow**.

### Live URL
- **User site** (`<username>.github.io` repo): `https://<username>.github.io`
- **Project site** (any other repo name): `https://<username>.github.io/<repo-name>`

> If using a project site, add `base: '/<repo-name>/'` to `vite.config.ts`.

---

## 📁 Project Structure

```
├── .github/
│   └── workflows/
│       └── deploy.yml      # GitHub Actions CI/CD
├── src/
│   ├── App.tsx             # Main app — all sections
│   ├── main.tsx            # React entry point
│   ├── index.css           # Tailwind CSS import
│   └── utils/
│       └── cn.ts           # Class name utility
├── index.html              # HTML entry point
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript config
├── package.json
└── README.md
```

---

## 📜 License

MIT — do whatever you want with it.
