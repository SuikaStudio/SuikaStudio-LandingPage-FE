<div align="center">

  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./public/brand/logo-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./public/brand/logo-light.png" />
    <img alt="Suika Studio Logo" src="./public/brand/logo-light.png" width="260" />
  </picture>

  <h3>Suika Studio — Dev's Creative Studio (Web, IoT, Infra & Bots)</h3>

  <p>
    <strong>A creative developer studio and community for building, designing, discussing, learning, and experimenting.</strong>
  </p>

  <p>
    <a href="https://suikastd.dev"><img src="https://img.shields.io/badge/Website-suikastd.dev-10b981?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Website" /></a>
    <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-16.4-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js 16" /></a>
    <a href="https://react.dev"><img src="https://img.shields.io/badge/React-19.3-149eca?style=for-the-badge&logo=react&logoColor=white" alt="React 19" /></a>
    <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" /></a>
    <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-5.0-3178c6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
    <a href="https://bun.sh"><img src="https://img.shields.io/badge/Runtime-Bun-fbf0df?style=for-the-badge&logo=bun&logoColor=black" alt="Bun" /></a>
  </p>

  <p>
    <a href="https://suikastd.dev"><strong>🌐 Live Website</strong></a> •
    <a href="https://bot.suikastd.dev"><strong>🤖 Suika Bot</strong></a> •
    <a href="https://fekk-saldo.suikastd.dev"><strong>💳 Fake Saldo</strong></a> •
    <a href="https://github.com/suikastudio"><strong>💻 GitHub</strong></a>
  </p>

</div>

---

## 📌 Overview

**`suikastudio-web`** is the official website of **[Suika Studio](https://suikastd.dev)**, a creative developer studio and community focused on **Web, IoT, Infrastructure, and Bots**.

It serves as the studio's official hub: it introduces who we are, how we work together, and the experiments we have shipped for the public.

---

## 🚀 Featured Works

### 1. 🤖 Suika Bot — Multi-Functional WhatsApp Bot
> **URL:** [https://bot.suikastd.dev](https://bot.suikastd.dev)

<p align="center">
  <a href="https://bot.suikastd.dev">
    <img src="./public/projects/suikabot-preview.webp" alt="Suika Bot Preview" width="85%" />
  </a>
</p>

**Suika Bot** is a multi-purpose WhatsApp bot packed with features that make everyday tasks easier, help manage groups, and liven up community chats, all from inside the conversation.

---

### 2. 💳 Fake Saldo — Web Balance & Transaction Simulator
> **URL:** [https://fekk-saldo.suikastd.dev](https://fekk-saldo.suikastd.dev)

<p align="center">
  <a href="https://fekk-saldo.suikastd.dev">
    <img src="./public/projects/fekk-saldo-preview.webp" alt="Fake Saldo Preview" width="85%" />
  </a>
</p>

**Fake Saldo** is a web simulator for creating fake balance and transaction history screens, made purely for fun with friends. What you enter is only processed briefly on the server to build the display, then discarded: **nothing is stored or tracked**. See the [Privacy Policy](https://suikastd.dev/privacy-policy#fekk-saldo) for details.

---

## 🛠️ Tech Stack

| Category | Technology |
| :--- | :--- |
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router) |
| **UI Library** | [React 19](https://react.dev/) + React Compiler |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) |
| **Icons** | [Lucide React](https://lucide.dev/) & custom SVG brand icons |
| **Font** | [Geist Sans & Geist Mono](https://vercel.com/font) (`next/font/google`) |
| **Package Manager & Runtime** | [Bun](https://bun.sh/) |
| **Hosting** | [Cloudflare Pages](https://pages.cloudflare.com/) (static export) |

---

## 📂 Project Structure

```text
suikastudio-web/
├── public/
│   ├── brand/                  # Logos (horizontal, vertical, logogram; light & dark), og-image
│   │   └── applications/       # Brand application photos
│   ├── projects/               # Project preview images
│   └── _redirects              # Short URLs for Cloudflare Pages (/privacy, /tos, /terms)
├── src/
│   ├── app/                    # Next.js App Router (layout, page, globals.css, robots, sitemap, manifest)
│   │   ├── brand-guidelines/   # Brand Guidelines page
│   │   ├── privacy-policy/     # Privacy Policy page
│   │   └── terms-of-service/   # Terms of Service page
│   ├── components/
│   │   ├── brand/              # Brand Guidelines sections & components
│   │   ├── layout/             # Navbar, Footer, ThemeToggle, LanguageToggle
│   │   ├── legal/              # LegalDocument (shared by both legal pages)
│   │   ├── sections/           # Hero, Statement, Products, Features, Faq, CommunityCta
│   │   └── ui/                 # Shared UI: cursor, animations, scroll backdrop, table of contents, icons
│   ├── data/                   # Site config, products, brand data, legal page metadata
│   ├── i18n/                   # Indonesian & English dictionaries, legal page content, language provider
│   └── types/                  # TypeScript types
├── AGENTS.md                   # Project rules & design system (color, radius, spacing, component tokens)
└── package.json
```

---

## 💻 Getting Started

Make sure you have **[Bun](https://bun.sh/)** (recommended) or **Node.js 20+** installed.

1. **Clone the repository**
   ```bash
   git clone https://github.com/suikastudio/suikastudio-web.git
   cd suikastudio-web
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Start the development server**
   ```bash
   bun run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build & preview the production version**

   This project uses `output: "export"`, so the build produces static files in `out/` (this is what gets deployed to Cloudflare Pages). `next start` does **not** work with static export; preview the build with a static server instead:
   ```bash
   bun run build
   bunx serve out
   ```

5. **Lint**
   ```bash
   bun run lint
   ```

---

## 🤝 Connect with Suika Studio

Follow our latest experiments in **Web, IoT, Infra & Bots**, or say hi through our official channels:

- 🌐 **Website**: [https://suikastd.dev](https://suikastd.dev)
- 💻 **GitHub**: [github.com/suikastudio](https://github.com/suikastudio)
- 📸 **Instagram**: [@suikastudio.dev](https://instagram.com/suikastudio.dev)
- 🎵 **TikTok**: [@suikastudio.dev](https://tiktok.com/@suikastudio.dev)
- 📘 **Facebook**: [facebook.com/suikastudio.dev](https://facebook.com/suikastudio.dev)

Using our name or logo? Please follow the [Brand Guidelines](https://suikastd.dev/brand-guidelines). See also our [Privacy Policy](https://suikastd.dev/privacy-policy) and [Terms of Service](https://suikastd.dev/terms-of-service).

---

<div align="center">
  <img src="./public/brand/logo-icon.png" alt="Suika Icon" width="42" />
  <p><strong>© 2026 Suika Studio (suikastd.dev). All rights reserved.</strong></p>
</div>
