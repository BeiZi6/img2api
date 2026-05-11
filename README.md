<div align="center">

# img2api

**Self-hosted WebUI for any OpenAI-compatible image API.**

<sub>Serif typography · dual themes · concurrent generation · bring your own base URL</sub>

[中文](#-中文) · [English](#-english)

</div>

---

## ✦ English

img2api is a minimal, beautiful WebUI that turns any OpenAI-compatible `images/generations` and `images/edits` endpoint into a focused creative workspace.

Point it at `api.openai.com`, an API gateway, or a self-hosted proxy (sub2api, new-api, one-api, LiteLLM) — paste your key, pick a model, and generate.

### Highlights

- **Works with any OpenAI-compatible image API** — edit base URL and model at runtime, no code changes
- **Serif-first design** — Cormorant Garamond display + EB Garamond body, editorial journal aesthetic
- **Dual themes** — Ivory & Vermilion (light) / Nocturne & Gilt (dark), persisted per device
- **Concurrent generation** — `n=2/3/4` runs in parallel, images appear as they finish
- **Reference-aware edits** — drop up to 6 PNG/JPG/WEBP references for `images/edits`
- **Iteration board** — pick any result, continue from it, branch with remix recipes
- **Drop cap, roman numerals, old-style numerals** — 9 locales ship with proper CJK fallback fonts
- **Privacy-first** — API key and base URL stay in localStorage; server-proxy mode optional

### Quick start

```bash
git clone https://github.com/xyushan/img2api.git
cd img2api
npm install
npm run dev
```

Open http://localhost:3000 and enter any OpenAI-compatible base URL and API key.

### Production build

```bash
npm run build
HOSTNAME=0.0.0.0 PORT=3000 node .next/standalone/server.js
```

Vercel and Docker-style deploys both work out of the box (Next.js `output: "standalone"`).

### Tech stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · shadcn/ui · Base UI · Sonner

---

## ✦ 中文

img2api 是一个极简的自部署 WebUI，把任何 **OpenAI 兼容** 的 `images/generations` / `images/edits` 接口变成顺手的创作工作台。

你可以把 Base URL 指向官方 OpenAI、API 网关，或你自建的中转服务（sub2api、new-api、one-api、LiteLLM）—— 填入 key、选模型、出图。

### 特色

- **兼容任何 OpenAI 形态的图像接口**，Base URL 和模型运行时可改，无需改代码
- **衬线字体美学** Cormorant + EB Garamond，文学期刊的版面感
- **双主题**：象牙墨色（日间）/ 墨夜金箔（夜间），本地持久化
- **并发生成**：n=2/3/4 时并行请求，完成一张显示一张
- **参考图支持**：最多 6 张 PNG/JPG/WEBP，用于 edits 接口
- **迭代画板**：选中任一结果作为下一轮的参考图，配合 remix 配方快速分支
- **细节**：首字下沉、罗马数字段标、旧体数字、9 种语言 + CJK 字体回退
- **隐私友好**：Key 和 Base URL 只存浏览器 localStorage，也支持 server-proxy

### 快速开始

```bash
git clone https://github.com/xyushan/img2api.git
cd img2api
npm install
npm run dev
```

打开 http://localhost:3000，填入任意 OpenAI 兼容的 Base URL 与 API Key。

### 生产构建

```bash
npm run build
HOSTNAME=0.0.0.0 PORT=3000 node .next/standalone/server.js
```

Vercel、Docker 直接能跑（Next.js `output: "standalone"`）。

### 技术栈

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · shadcn/ui · Base UI · Sonner

---

<div align="center">

MIT License · PR & issue welcome

</div>
