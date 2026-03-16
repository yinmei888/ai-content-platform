# AI内容生成平台

> 多模态AI驱动的营销内容生成SaaS平台

## 项目简介

面向电商和内容创作者的AI驱动SaaS平台，通过多模态AI能力（图像、视频、文本）自动生成营销内容，包括产品图片、视频脚本和短视频，降低内容创作门槛，提高内容生成效率。

## 核心功能

### 功能一：AI内容生成
- 上传1-15张产品图片
- 自动生成白底图
- AI生成5-7张电商商品图
- 智能挖掘产品卖点并生成视频脚本
- 一键生成多语言营销短视频

### 功能二：视频本地化处理
- 音频识别转中文（可编辑）
- 去除视频字幕和音频
- 生成多语言版本视频
- 字幕和口型精准同步

## 技术架构

```
┌─────────────────────────────────────────────────────────┐
│                     用户浏览器                             │
└────────────────────┬────────────────────────────────────┘
                     │ HTTPS
┌────────────────────▼────────────────────────────────────┐
│              Cloudflare CDN + Pages                     │
│          (Next.js 14 SSR/SSG)                           │
└────────────────────┬────────────────────────────────────┘
                     │ API Requests
┌────────────────────▼────────────────────────────────────┐
│              Cloudflare Workers                          │
│          (API路由 + 业务逻辑)                             │
└──────────┬───────────────────────────┬──────────────────┘
           │                           │
┌──────────▼─────────┐    ┌──────────▼────────────────────┐
│   Cloudflare D1    │    │   Cloudflare Queues           │
│   (SQLite数据库)   │    │   (异步任务队列)               │
└────────────────────┘    └──────────┬────────────────────┘
                                     │
┌────────────────────┬───────────────▼──────────────────┐
│   Cloudflare R2    │    自建GPU服务器 (AI模型处理)       │
│   (对象存储)       │    - rembg (白底图)               │
└────────────────────┘    - Wav2Lip (口型同步)          │
                                └──────────────────────────┘
```

## 技术栈

### 前端
- **框架：** Next.js 14+ (App Router)
- **语言：** TypeScript
- **样式：** TailwindCSS + shadcn/ui
- **状态管理：** React Query (TanStack Query)
- **部署：** Cloudflare Pages

### 后端
- **运行时：** Cloudflare Workers
- **语言：** TypeScript
- **数据库：** Cloudflare D1 (SQLite)
- **对象存储：** Cloudflare R2
- **队列：** Cloudflare Queues
- **部署：** wrangler CLI

### AI模型服务
- **运行时：** Python 3.11
- **框架：** FastAPI
- **部署：** Docker + GPU服务器
- **模型：**
  - rembg（白底图处理）
  - Wav2Lip（口型同步）

### 第三方AI服务
- **商品图生成：** Nano Banana 2 API
- **脚本生成：** Gemini 3.1 API
- **视频生成：** Sora 2 API
- **音频识别：** Whisper API
- **语音合成：** ElevenLabs/Azure TTS API

## 项目结构

```
ai-content-platform/
├── frontend/                 # Next.js前端应用
│   ├── app/
│   │   ├── (auth)/          # 登录/注册页面
│   │   ├── dashboard/       # 员工工作台
│   │   └── admin/           # 管理后台
│   ├── components/          # React组件
│   ├── lib/               # 工具函数
│   └── public/            # 静态资源
│
├── backend/                  # Cloudflare Workers后端
│   ├── src/
│   │ │  ├── handlers/       # API路由处理
│   │ │  ├── services/       # 业务逻辑
│   │ │  ├── ai/            # AI调用封装
│   │ │  └── queue/         # 任务队列处理
│   └── wrangler.toml        # Cloudflare配置
│
├── ai-models/               # 自建AI模型服务
│   ├── rembg-service/       # 白底图处理
│   └── lipsync-service/     # 口型同步
│
├── docs/                    # 项目文档
│   └── mvp.md             # MVP需求文档
│
├── scripts/                  # 部署和工具脚本
│
└── README.md                # 项目说明
```

## 快速开始

### 前置要求

- Node.js 18+
- Python 3.11+
- Docker (用于GPU服务)
- Cloudflare账号
- GitHub账号

### 安装

```bash
# 克隆仓库
git clone https://github.com/yinmei888/ai-content-platform.git
cd ai-content-platform

# 安装前端依赖
cd frontend
npm install

# 安装后端依赖
cd ../backend
npm install
```

### 开发

```bash
# 启动前端开发服务器
cd frontend
npm run dev

# 启动后端开发服务器
cd backend
npx wrangler dev
```

### 部署

```bash
# 部署前端到 Cloudflare Pages
cd frontend
npm run build
npx wrangler pages deploy .dist

# 部署后端到 Cloudflare Workers
cd backend
npx wrangler deploy
```

## 数据模型

详见 [docs/mvp.md](docs/mvp.md)

## API文档

详见 [docs/api.md](docs/api.md)

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License

## 联系方式

- 项目地址：https://github.com/yinmei888/ai-content-platform
- 问题反馈：https://github.com/yinmei888/ai-content-platform/issues

---

**版本：** v1.0 MVP  
**最后更新：** 2026-03-16
