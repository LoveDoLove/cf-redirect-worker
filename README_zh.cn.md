# cf-redirect-worker

[![Deploy to Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![Wrangler](https://img.shields.io/badge/Wrangler-v4-blue?style=flat-square)](https://github.com/cloudflare/workers-sdk)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

[English README](README.md) | [Whitepaper (白皮书)](WHITE_PAPER.md)

`cf-redirect-worker` 是一个基于 Cloudflare Workers 构建的高性能、无服务器（Serverless）多域名重定向 Worker。它摒弃了生硬的 HTTP 302 直接跳转，转而提供一个优雅、响应式的 3 秒倒计时过渡页面，具备安全的 URL 处理、多重跳转回退机制以及严格的安全响应头。

---

## 🌟 核心功能

- **多域名路由支持**：通过集中式的配置字典，在一个 Worker 中轻松管理多个自定义域名和主机名。
- **3 秒倒计时过渡页**：向用户展示清晰的倒计时动画与目标链接，提升用户体验与品牌信任感。
- **多重回退机制**：内置 JavaScript 定时跳转、`<meta>` 刷新回退，以及可点击的 "Redirect now" 备用链接。
- **零依赖与极致轻量**：纯原生 JavaScript (ES Modules) 边缘计算，无臃肿框架、数据库或第三方服务依赖。
- **安全防护**：内置 HTML 实体转义防范 XSS 攻击，配置严格的安全响应头（`X-Frame-Options`、`X-Content-Type-Options`、`Referrer-Policy`），未知主机名安全返回 HTTP 404。
- **Cloudflare 无缝集成**：通过 Wrangler 配置 `custom_domain: true` 自动完成 DNS 与 SSL 证书配置。

---

## 🚀 快速上手

### 1. 克隆与安装
```bash
git clone https://github.com/LoveDoLove/cf-redirect-worker.git
cd cf-redirect-worker
npm install
```

### 2. 配置重定向规则
编辑 `src/index.js` 中的 `REDIRECTS` 字典：
```javascript
const REDIRECTS = {
  "lovedolove.loc.cc": "https://lovedolove.hidns.co/",
  "aifadian.loc.cc": "https://linktr.ee/lovedolove",
};
```

### 3. 部署到 Cloudflare
登录并部署：
```bash
npx wrangler login
npx wrangler deploy
```

---

## 📂 详细文档

查看 `docs/` 目录了解更多技术细节：
- [架构设计白皮书](docs/architecture.md)
- [部署与运维指南](docs/deployment.md)
- [自定义域名与 DNS 配置](docs/custom-domains.md)
- [安全策略与防护](docs/security.md)

---

## 📄 开源协议

本项目基于 [MIT License](LICENSE) 开源。
