# cf-redirect-worker

[![Deploy to Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![Wrangler](https://img.shields.io/badge/Wrangler-v4-blue?style=flat-square)](https://github.com/cloudflare/workers-sdk)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

[简体中文版 (Chinese README)](README_zh.cn.md) | [Whitepaper (白皮书)](WHITE_PAPER.md)

`cf-redirect-worker` is a lightning-fast, serverless, multi-domain redirection worker built on Cloudflare Workers. Instead of an abrupt HTTP 302 redirect, it presents a polished, responsive 3-second countdown landing page with secure URL handling, fallback mechanisms, and strict security headers.

---

## 🌟 Key Features

- **Multi-Domain Routing**: Manage unlimited custom domains and hostnames from a single centralized configuration dictionary.
- **3-Second Countdown Landing Page**: Provides a graceful user experience with a visible countdown timer before automatic redirection.
- **Robust Fallbacks**: Includes both JavaScript timer redirection and `<meta>` refresh fallback, plus a clickable "Redirect now" link.
- **Zero Dependencies**: Pure vanilla JavaScript (ES Modules) running on the edge—no bloated frameworks, databases, or external services required.
- **Security First**: Built-in HTML entity escaping against XSS, strict Content Security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`), and secure 404 handling for unknown hostnames.
- **Automated Cloudflare Integration**: Seamless Custom Domain provisioning (`custom_domain: true`) via Wrangler.

---

## 🚀 Quick Start

### 1. Clone & Install
```bash
git clone https://github.com/LoveDoLove/cf-redirect-worker.git
cd cf-redirect-worker
npm install
```

### 2. Configure Redirects
Edit `src/index.js` to update your hostname mappings:
```javascript
const REDIRECTS = {
  "lovedolove.loc.cc": "https://lovedolove.hidns.co/",
  "aifadian.loc.cc": "https://linktr.ee/lovedolove",
};
```

### 3. Deploy to Cloudflare
Authenticate and deploy using Wrangler:
```bash
npx wrangler login
npx wrangler deploy
```

---

## 📂 Documentation & Guides

Explore the `docs/` directory for in-depth guides:
- [Architecture Overview](docs/architecture.md)
- [Deployment Guide](docs/deployment.md)
- [Custom Domains & DNS](docs/custom-domains.md)
- [Security & Hardening](docs/security.md)

---

## 📄 License

Licensed under the [MIT License](LICENSE).
