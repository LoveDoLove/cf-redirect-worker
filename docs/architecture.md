# Architecture Overview

This document details the system architecture, data flow, and design decisions behind `cf-redirect-worker`.

---

## 1. High-Level Architecture

`cf-redirect-worker` operates entirely at the edge on Cloudflare Workers. There are no origin servers, databases, or container instances to maintain.

```
Incoming Request ──► Cloudflare Edge (Anycast) ──► Workers Runtime ──► HTML Response / 404
```

---

## 2. Request Lifecycle

1. **Request Reception**: A user sends an HTTP or HTTPS request to `lovedolove.loc.cc` or `aifadian.loc.cc`.
2. **Edge Termination**: Cloudflare terminates TLS at the nearest edge data center.
3. **Worker Invocation**: The Cloudflare Workers runtime executes `src/index.js` for the matching route.
4. **Hostname Resolution**:
   - The Worker extracts `url.hostname`.
   - It checks the `REDIRECTS` registry.
5. **Response Generation**:
   - **Match Found**: Escapes the target URL and returns a responsive HTML page with a 3-second countdown, meta refresh tag, and security headers (HTTP 200).
   - **No Match**: Returns plain text `"Not Found"` with HTTP status `404`.

---

## 3. Key Design Decisions

- **Why a 3-second countdown instead of 302?**
  A countdown page provides visual context, brand reinforcement, and a clear transitional experience for users before arriving at the final destination.
- **Why Vanilla JavaScript?**
  Zero dependencies mean zero bundle overhead, instantaneous startup times in V8 isolates, and zero supply-chain vulnerability risks.
