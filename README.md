<div align="center">

<img src="./docs/screenshots/banner.jpg" alt="星河基座 AI（Starriverbase）" width="100%" />

# 星河基座 AI（Starriverbase）

**企业级全模型 API 聚合中转站 · 多平台订阅制 SaaS · 原生 AI 对话与 AI 创作工作台 · 白标代理系统**

[![Go](https://img.shields.io/badge/Backend-Go%201.23+-00ADD8?style=flat-square&logo=go)](https://go.dev/)
[![Vue](https://img.shields.io/badge/Frontend-Vue%203%20+%20TypeScript-4FC08D?style=flat-square&logo=vue.js)](https://vuejs.org/)
[![TailwindCSS](https://img.shields.io/badge/Style-TailwindCSS%203.4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL%2016-4169E1?style=flat-square&logo=postgresql)](https://www.postgresql.org/)
[![Redis](https://img.shields.io/badge/Cache-Redis%207-DC382D?style=flat-square&logo=redis)](https://redis.io/)

</div>

---

## ✨ 项目简介

**星河基座 AI（Starriverbase）** 是基于 Go 高并发网关与 Vue 3 商业化前端打造的一站式大模型 API 聚合与订阅分发平台。  
面向个人开发者、研发团队、企业采购与白标代理商，提供**免代理低延迟直连、多平台包月订阅、原生 AI 对话与生图工作台、多租户白标分销**等完整商业闭环能力。

<br />

<div align="center">

| 扫码加入交流群 | 💬 星河基座开源交流群（技术交流 / 部署答疑） |
| :---: | :--- |
| <img src="./docs/screenshots/qq-group.jpg" alt="星河基座开源交流群" width="160" /> | **QQ 群号：`748844582`** <br /><br />部署上线、渠道对接或二次开发等技术问题，欢迎进群交流！<br /><br />- 🛠️ **部署答疑**：Linux 单二进制 / Docker Compose / Caddy 自动 HTTPS<br />- 🔌 **渠道对接**：Claude / OpenAI / Gemini / Grok / DeepSeek / 生图接入<br />- 🚀 **版本动态**：第一时间获取定制版 Codex 客户端与新版本更新<br />- 🌐 **在线演示**：[https://starriverbase.com](https://starriverbase.com)（演示站点） |

</div>

> **🗓️ 版本更新计划｜每周日晚上 20:00（UTC+8）固定迭代发布**
> - **模型与协议同步**：第一时间跟进主流大模型新版本、多模态接口与上游兼容性优化；
> - **商业化能力打磨**：持续升级订阅计费、支付通道、白标代理与前后台交互体验；
> - **客户端与生态推进**：稳步推进星河定制版 Codex 客户端、AI 对话与 AI 创作工作台迭代。

---

## 🚀 核心亮点

### 1. 六大主流模型专线一站接入
全面兼容 **Anthropic（Claude Code / Messages）**、**OpenAI（Chat Completions / Responses / Images）**、**Google Gemini（v1beta）**、**xAI Grok** 与 **DeepSeek** 协议：
- **Claude 编程专线**：完整支持 `Claude Haiku / Sonnet / Opus / Fable` 系列，原生兼容 Claude Code、Cursor 与 Prompt Cache 长上下文缓存；
- **OpenAI 全能专线**：覆盖 `GPT-5.6 / GPT-6 / GPT-6.1 / GPT-6.2` 全系对话与推理模型；
- **AI 创作生图专线**：专用高速视觉节点，支持 `GPT Image 1 ~ 2.6` 文生图与参考图重绘（图生图）；
- **Grok 极速专线**：低延迟 `grok-4.5 / 4.6 / 4.7` 实时响应；
- **DeepSeek 推理专线**：兼容 Anthropic / Claude Code 协议的国产旗舰推理专线；
- **Gemini 多模态专线**：支持超长上下文与多模态理解。

![官网首屏与实时演示舞台](./docs/screenshots/home.png)

### 2. 中国商业化纯订阅制 & 无感溢价计费
- **多平台独立包月体系**：支持按 **月卡 / 季卡（8 折）/ 年卡（6 折）** 订阅，具备日 / 周 / 月滚动配额控制；
- **无感溢价与利润隔离**：支持在渠道定价层直接叠加溢价，用户端统一展示标准 `1x` 倍率与 `Credits` 计量，后台清晰核算成本与毛利；
- **多种支付与卡密闭环**：原生支持 **易支付（EasyPay）**、支付宝、微信支付、Stripe 以及后台批量生成兑换码卡密；
- **企业级合规保障**：内置 **服务条款、使用政策、支持的国家和地区、服务特定条款、隐私政策** 完整合规中心，支持对公转账与增值税专票/普票流程。

![六大专线订阅定价](./docs/screenshots/pricing.png)

### 3. 原生内置「AI 对话」与「AI 创作」工作台
- **AI 对话操练场（`/chat`）**：自动同步后台已上架的全部对话模型，按所选模型自动匹配 Anthropic / OpenAI 协议与用户密钥，支持 SSE 流式输出、System Prompt、Temperature 调节与多会话管理；
- **AI 创作工作台（`/create`）**：三段式商业化生图工作台，支持**参考图上传（图生图）**、双栏模型选择器、画面比例/画质/张数参数调节、实时 Credits 预估、8 大商业场景一键「做同款」及高清原图下载。

| AI 对话操练场（全模型流式对话） | AI 创作工作台（文生图 / 图生图） |
| :---: | :---: |
| ![AI 对话操练场](./docs/screenshots/chat.png) | ![AI 创作工作台](./docs/screenshots/create.png) |

### 4. 官网实时模型覆盖矩阵、接入文档与定制客户端
- **实时模型覆盖菱形矩阵（`#models`）**：鼠标悬停任意厂商图标，自动弹出悬浮气泡展示当前真实在售模型 ID、Credits 单价与一键复制按钮；
- **10 大行业解决方案（`/use-cases`）** 与 **交互式快速接入文档（`/docs`）**，覆盖 Claude Code、Cursor、Python、Node.js 与 cURL；
- **客户端下载预告页（`/download`）**：星河定制版 Codex 桌面与终端套件即将上线，支持全站悬浮商务咨询挂件与深色/浅色模式自适应。

![实时模型覆盖矩阵与悬停气泡](./docs/screenshots/models.png)

| 交互式快速接入文档 | 定制版 Codex 客户端下载预告 |
| :---: | :---: |
| ![快速接入文档](./docs/screenshots/docs.png) | ![客户端下载](./docs/screenshots/download.png) |

### 5. 多租户白标代理 & 招商加盟系统（`/partner`）
- **实时白标品牌预览器 + 收益测算器**：代理商可在线预览自定义品牌名称、Logo、主题色与独立域名效果；
- **Host 动态租户识别**：Go 后端根据访问域名（`Host` / `X-Forwarded-Host`）自动切换站点名称、Logo 与品牌配置，配合 **Caddy On-Demand TLS** 实现代理商独立域名自动签发 HTTPS 证书；
- **后台集中管控（`/admin/partners`）**：支持加盟申请审核、独立域名租户增删改查与分成管理。

![招商加盟与实时白标品牌预览](./docs/screenshots/partner.png)

![后台白标代理与招商管控中心](./docs/screenshots/admin-partners.png)

### 6. 蓝白商业化控制台与管理后台全面重构
- **统一亮色蓝白商业视觉**：彻底告别传统深色/简陋后台，采用统一高质感蓝白商业卡片、单栏/悬浮迷你 Dock 导航与丝滑入场动效；
- **全中文 Credits 计量体系**：用户端统一以 `可用 Credits` 直观展示余额与消费明细，去除冗余英文切换；
- **商业化闭环工作台**：深度重构 **管理员仪表盘**、**订阅与账单中心（月付 / 季付 8 折 / 年付 6 折）** 与 **邀请返利中心（含实时收益测算器与分销等级矩阵）**。

| 管理后台商业化仪表盘（悬浮 Dock） | 用户端订阅与账单中心（`/purchase`） |
| :---: | :---: |
| ![管理后台仪表盘](./docs/screenshots/admin-dashboard.png) | ![用户端订阅中心](./docs/screenshots/console-purchase.png) |

| 用户端邀请返利中心（`/affiliate`） | |
| :---: | :---: |
| ![邀请返利中心](./docs/screenshots/console-affiliate.png) | |

### 7. 单一二进制部署 & 轻量高效
- 前端构建产物直接嵌入 Go 二进制文件（`go build -tags embed`），生产服务器无需 Node.js 环境；
- **2 核 4G** 云服务器即可稳定运行（PostgreSQL 16 + Redis 7 + Caddy 2 + Sub2API）。

---

## 🛠️ 技术栈

| 层级 | 技术选型 |
| --- | --- |
| **前端** | Vue 3, TypeScript, Vite 5, Tailwind CSS 3.4, Pinia, Vue Router |
| **后端** | Go, Gin, Ent ORM, PostgreSQL 16, Redis 7 |
| **部署** | Docker Compose, Caddy 2（自动 SSL + 强制 HTTPS）, Systemd |

---

## 📦 本地开发与构建

### 环境要求
- Go 1.23+
- Node.js 20+ & pnpm 9
- PostgreSQL 16 & Redis 7

### 1. 前端开发与打包
```bash
cd frontend
pnpm install
pnpm dev       # 本地热更新开发 (http://localhost:3000)
pnpm run build # 构建生产静态资源至 backend/internal/web/dist
```

### 2. 后端编译（含嵌入前端）
```bash
cd backend
# 本地运行
go build -tags embed -o bin/sub2api ./cmd/server

# 交叉编译 Linux amd64 生产包
GOOS=linux GOARCH=amd64 CGO_ENABLED=0 go build -tags embed -ldflags "-s -w" -o bin/sub2api-linux-amd64 ./cmd/server
```

---

## 📄 运营主体

© 2026 **星河基座（浙江）人工智能应用软件有限公司**
