# Security & Hardening

Security is a foundational pillar of `cf-redirect-worker`. This document outlines the defensive measures implemented in the codebase.

---

## 1. XSS Prevention & URL Escaping

When rendering destination URLs inside HTML templates, untrusted or dynamic strings must be escaped. The worker implements an `escapeHtml()` helper function:
```javascript
function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
```
This neutralizes injection vectors in HTML attributes and anchor text.

---

## 2. Security Response Headers

Every successful redirect page response includes hardened HTTP security headers:
- `Content-Type: text/html; charset=UTF-8`
- `X-Content-Type-Options: nosniff` (Prevents MIME-type sniffing)
- `X-Frame-Options: DENY` (Protects against clickjacking by disallowing framing)
- `Referrer-Policy: strict-origin-when-cross-origin` (Controls referrer information leakage)

---

## 3. Strict 404 Fallback

Any request to an unconfigured hostname is rejected with a clean HTTP `404 Not Found` response, preventing unauthorized domain mapping abuse.
