# cf-redirect-worker — Comprehensive Technical Whitepaper
# cf-redirect-worker — 技术白皮书

---

## Abstract / 摘要

As modern web ecosystems expand, developers and organizations frequently manage multiple domain aliases, brand portals, and outbound redirects. Traditional server-based redirects or registrar-provided forwarding services often introduce latency, inflexible configuration, or lack visual feedback. 

**cf-redirect-worker** leverages Cloudflare's global edge network and Workers platform to provide a ultra-fast, serverless multi-domain redirect solution featuring a polished 3-second countdown landing page, robust security headers, and zero infrastructure overhead.

随着现代网络生态的扩展，开发者和企业经常需要管理多个域名别名、品牌门户和外部重定向。传统的基于服务器的重定向或域名注册商提供的转发服务往往存在延迟高、配置不灵活或缺乏视觉反馈的问题。

**`cf-redirect-worker`** 利用 Cloudflare 全球边缘网络和 Workers 平台，提供了一个极速、无服务器的多域名重定向解决方案，具备精美的 3 秒倒计时过渡页、严密的安全头防护以及零基础设施维护成本。

---

## 1. Project Vision & Design Philosophy / 项目愿景与设计理念

### 1.1 Vision / 愿景
To empower developers with an instant, highly scalable, and secure edge-native redirection engine that unifies multiple domains under a single codebase while delivering an optimal end-user transition experience.

赋予开发者一个即时、高扩展且安全的边缘原生重定向引擎，将多个域名统一在单一代码库下，同时为终端用户提供最佳的跳转过渡体验。

### 1.2 Design Philosophy / 设计理念
- **Minimalism (极简主义)**: Zero external dependencies, pure ES modules, and lean codebases. Every line of code must justify its existence.
- **Edge-First (边缘优先)**: Executing close to the user on Cloudflare's global network, achieving sub-millisecond response initialization.
- **Security by Default (默认安全)**: Automatic HTML entity escaping, strict security response headers, and explicit 404 handling.
- **Developer Experience (开发者体验)**: Simple Wrangler configuration, automated Custom Domain provisioning, and clear documentation.

---

## 2. Architecture & Core Concepts / 架构与核心概念

### 2.1 System Architecture / 系统架构
```
[User Request (HTTP/HTTPS)]
         │
         ▼
[Cloudflare Global Edge Network]
         │ (Custom Domain / AAAA 100::)
         ▼
[Cloudflare Workers Runtime (V8 Isolate)]
         │
         ├──► Hostname match in REDIRECTS?
         │         ├── YES ──► Render 3s Countdown HTML (HTTP 200)
         │         └── NO  ──► Return HTTP 404 Not Found
         │
         ▼
[Browser Execution (JS Timer / Meta Refresh / User Click)]
         │
         ▼
[Final Destination URL]
```

### 2.2 Core Concepts / 核心概念
- **Hostname-Based Routing**: Inspects `new URL(request.url).hostname` to determine the target domain mapping.
- **Centralized Registry**: A single JavaScript object `REDIRECTS` holds all routing rules, making audits and modifications trivial.
- **Hybrid Redirection Fallback**: Combines JavaScript `setTimeout`/`setInterval` countdown, HTML `<meta http-equiv="refresh">`, and a manual anchor link to ensure 100% redirect reliability across browsers and restrictive client environments.

---

## 3. Technical Design / 技术设计

### 3.1 Worker Implementation (`src/index.js`)
The worker isolates request handling into an asynchronous `fetch` event handler:
1. Parses request URL and extracts hostname.
2. Looks up hostname in `REDIRECTS`.
3. If found, escapes destination URL securely via `escapeHtml()` and renders the responsive HTML card with security headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`).
4. If not found, returns `404 Not Found`.

### 3.2 Configuration (`wrangler.jsonc`)
Utilizes Wrangler v4 JSONC configuration with schema validation, binding custom domains directly to the worker via `custom_domain: true` routing entries, which automatically provisions Cloudflare DNS AAAA records (`100::`) and edge SSL certificates.

---

## 4. Future Roadmap / 未来发展规划

- **Phase 1 (Current)**: Multi-domain support, 3-second countdown landing page, security headers, Wrangler automated deployment.
- **Phase 2**: Analytics telemetry integration (tracking redirect click-through rates and geo-distribution via Cloudflare Analytics Engine).
- **Phase 3**: Dynamic redirect rule management via Cloudflare KV / D1 for zero-downtime routing updates without code redeployment.

---

## Conclusion / 结论

`cf-redirect-worker` demonstrates how modern edge computing can simplify mundane infrastructure tasks while elevating user experience and security standards. By combining Cloudflare Workers with a zero-dependency design, it achieves unmatched speed, reliability, and maintainability.
