# Deployment Guide

This guide covers setup, local development, and deploying `cf-redirect-worker` using Wrangler.

---

## Prerequisites

- Node.js (v18+)
- Cloudflare account with active zones for your domains
- Wrangler CLI (installed via devDependencies or globally)

---

## Local Development & Testing

To test the worker locally with Wrangler:
```bash
npx wrangler dev
```

---

## Production Deployment

1. **Authenticate with Cloudflare**:
   ```bash
   npx wrangler login
   ```

2. **Deploy to Cloudflare**:
   ```bash
   npx wrangler deploy
   ```

Wrangler will automatically compile the worker script, upload it to Cloudflare's edge, and provision the Custom Domains configured in `wrangler.jsonc`.
