const REDIRECTS = {
  "lovedolove.loc.cc": "https://lovedolove.hidns.co/",
  "aifadian.loc.cc": "https://linktr.ee/lovedolove",
};

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const target = REDIRECTS[url.hostname];
    if (target) {
      const safeTarget = escapeHtml(target);
      const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="refresh" content="3;url=${safeTarget}">
  <title>Redirecting...</title>
  <style>
    body { font-family: system-ui, sans-serif; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; background: #f9fafb; color: #1f2937; }
    .card { text-align: center; padding: 2rem; background: white; border-radius: 0.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1); max-width: 400px; width: 100%; }
    h1 { font-size: 1.25rem; margin-bottom: 0.75rem; }
    p { color: #4b5563; font-size: 0.95rem; margin-bottom: 1.5rem; }
    a { color: #2563eb; text-decoration: none; }
    a:hover { text-decoration: underline; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Redirecting you...</h1>
    <p>You will be redirected in <span id="countdown">3</span> seconds to <br><a href="${safeTarget}">${safeTarget}</a></p>
    <p><a href="${safeTarget}">Redirect now</a></p>
  </div>
  <script>
    let seconds = 3;
    const el = document.getElementById('countdown');
    const target = "${target}";
    const timer = setInterval(() => {
      seconds--;
      if (seconds > 0) {
        el.textContent = seconds;
      } else {
        clearInterval(timer);
        window.location.href = target;
      }
    }, 1000);
  </script>
</body>
</html>`;

      return new Response(html, {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=UTF-8",
          "X-Content-Type-Options": "nosniff",
          "X-Frame-Options": "DENY",
          "Referrer-Policy": "strict-origin-when-cross-origin",
        },
      });
    }
    return new Response("Not Found", { status: 404 });
  },
};
