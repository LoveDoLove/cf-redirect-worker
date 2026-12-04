# Custom Domains & DNS Configuration

`cf-redirect-worker` relies on Cloudflare Workers Custom Domains for routing traffic from custom hostnames directly to the Worker.

---

## 1. How Custom Domains Work

When you specify a custom domain in `wrangler.jsonc`:
```jsonc
{
  "routes": [
    {
      "pattern": "lovedolove.loc.cc",
      "custom_domain": true
    }
  ]
}
```
Wrangler and Cloudflare automatically:
- Verify ownership of the zone on your Cloudflare account.
- Create the necessary DNS AAAA records (`100::`) proxied through Cloudflare.
- Issue and manage SSL/TLS certificates for the custom domain.

---

## 2. Requirements

- The domain/zone must be active and managed under your Cloudflare account.
- You must have `Workers Routes Write` permissions or Administrator access.
