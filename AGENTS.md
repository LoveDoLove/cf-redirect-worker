# AGENTS.md — AI Coding Agent Guidelines for cf-redirect-worker

Welcome to **cf-redirect-worker**. This document serves as the primary technical reference and architectural guide for AI coding agents (Claude Code, Cursor, GitHub Copilot, etc.) working on this repository.

---

## Project Overview

`cf-redirect-worker` is a minimal, serverless, production-ready Cloudflare Worker designed to handle multi-domain hostname-based redirects with a polished 3-second delayed redirect landing page.

- **Runtime Environment:** Cloudflare Workers (V8 JavaScript isolate).
- **Tooling:** Wrangler CLI (`wrangler.jsonc`).
- **Languages:** Vanilla JavaScript (ES Modules).

---

## Core Architecture & Implementation

1. **Entry Point (`src/index.js`)**:
   - Exports a standard Cloudflare Worker ES module fetch handler.
   - Centralized `REDIRECTS` dictionary mapping hostnames to destination URLs.
   - Hostname extraction via `new URL(request.url).hostname`.
   - Returns a custom 3-second delayed redirect HTML page (HTTP 200) for configured hostnames, complete with:
     - JavaScript countdown timer (`window.location.href` redirect after 3 seconds).
     - Meta refresh tag fallback (`<meta http-equiv="refresh" content="3;url=...">`).
     - Clickable "Redirect now" link fallback.
     - HTML entity escaping (`escapeHtml`) to prevent XSS.
     - Strict security headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`).
   - Returns HTTP 404 (`Not Found`) for unconfigured hostnames.

2. **Configuration (`wrangler.jsonc`)**:
   - Uses modern JSONC format with schema validation.
   - Defines Custom Domains (`custom_domain: true`) under `routes` for automatic DNS (AAAA `100::`) and SSL certificate provisioning.

---

## Development & Maintenance Rules for Agents

1. **Minimalism & Laziness Protocol**:
   - Do not add external dependencies, frameworks, databases, or build steps unless explicitly requested.
   - Keep the codebase lean, direct, and zero-bloat.

2. **Verification First**:
   - After any modification, test behavior against actual requirements.
   - Verify deployment using `npx wrangler deploy` and test custom domains via Cloudflare edge.

3. **Documentation Structure**:
   - Detailed documentation lives under `docs/`.
   - Keep `CLAUDE.md` concise and pointing here.

---

## Detailed Documentation Index

- [[docs/architecture.md]] — System architecture, request lifecycle, and design decisions.
- [[docs/deployment.md]] — Setup, local development, and Wrangler deployment guide.
- [[docs/custom-domains.md]] — Configuring and managing Cloudflare Custom Domains and DNS zones.
- [[docs/security.md]] — Security headers, XSS prevention, and hardening measures.
