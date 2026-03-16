# AI内容生成平台 - MVP需求文档

**项目名称：** AI内容生成平台
**版本：** v1.0 MVP
**文档日期：** 2026-03-16
**创建人：** 产品团队

---

## 目录
1. [项目概述](#1-项目概述)
2. [用户角色与权限](#2-用户角色与权限)
3. [功能模块](#3-功能模块)
4. [技术架构](#4-技术架构)
5. [非功能需求](#5-非功能需求)
6. [MVP范围定义](#6-mvp范围定义)
7. [数据模型](#7-数据模型)
8. [API接口设计](#8-api接口设计)
9. [验收标准](#9-验收标准)

---

## 1. 项目概述

### 1.1 项目背景
面向电商和内容创作者的AI驱动SaaS平台，通过多模态AI能力（图像、视频、文本）自动生成营销内容，包括产品图片、视频脚本和短视频，降低内容创作门槛，提高效率。

### 1.2 目标用户
- **普通员工**：电商运营、内容创作者，需要快速生成营销内容
- **管理员**：团队管理者，需要配置AI模型、查看所有用户数据、管理成本

### 1.3 核心价值
- 批量产品图片处理与美化
- AI自动挖掘产品卖点并生成视频脚本
- 一键生成多语言营销短视频
- 视频本地化处理（翻译、字幕、口型同步）
- 数据隔离，保护用户隐私

---

## 2. 用户角色与权限

### 2.1 普通员工
**权限范围：**
- ✅ 注册/登录/个人信息管理
- ✅ 查看和编辑自己创建的所有项目
- ✅ 使用功能一：内容生成
- ✅ 使用功能二：视频本地化
- ❌ 无法查看其他员工的项目
- ❌ 无法配置AI模型
- ❌ 无法查看系统统计数据

### 2.2 管理员
**权限范围：**
- ✅ 所有普通员工的权限
- ✅ 查看所有用户的项目和内容
- ✅ 配置和更换AI模型（API Key、模型ID等）
- ✅ 查看系统使用统计和成本报表
- ✅ 用户管理（创建、禁用、删除）

---

## 3. 功能模块

### 3.1 用户认证模块

#### 3.1.1 注册
- 用户名（唯一）
- 密码（至少8位，包含字母和数字）
- 邮箱（可选，用于找回密码）
- 默认角色：普通员工（管理员账号需手动配置）

#### 3.1.2 登录
- 用户名 + 密码认证
- JWT Token返回，有效期7天
- 登录后跳转到工作台

#### 3.1.3 个人信息管理
- 修改密码
- 修改邮箱

---

### 3.2 功能一：AI内容生成

#### 3.2.1 功能描述
用户上传产品图片（1-15张），AI自动处理并生成白底图、电商商品图、视频脚本和营销短视频。

#### 3.2.2 输入项
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| 产品主图 | 图片列表 | 是 | 支持1-15张图片批量上传，每张最大10MB，格式：JPG/PNG |
| 产品名称/描述 | 文本 | 是 | 最多500字 |
| 生成内容语种 | 下拉选择 | 是 | 支持中文、英文、日文、韩文等 |
| 视频脚本条数 | 数字 | 是 | 3-10条，默认5条 |
| 视频时长（秒） | 数字 | 是 | 5-30秒，默认15秒 |
| 是否带字幕 | 布尔 | 是 | 默认：是 |

#### 3.2.3 操作流程

**步骤1：上传图片**
- 点击"添加"按钮上传图片
- 支持多选，一次最多15张
- 显示缩略图预览
- 支持删除单张或清空全部
- 实时显示已上传数量（x/15）

**步骤2：AI处理**
点击"开始生成"按钮后，系统按以下流程处理：

1. **白底图处理**
   - 调用自建rembg模型
   - 每张产品图片生成一张白底图
   - 状态显示：`处理中...` → `完成`

2. **商品图生成**
   - 调用Nano Banana 2大模型（可配置）
   - 每张白底图生成5-7张电商商品图
   - 要求：高质量、多角度、适合电商展示
   - 状态显示：`生成中...` → `完成`

3. **视频脚本生成**
   - 调用Gemini 3.1大模型（可配置）
   - 基于产品图片和名称/描述
   - 挖掘产品卖点，生成指定条数的视频脚本
   - 每条脚本包含：场景描述、旁白文案、时长建议
   - 脚本显示在编辑框中，支持人工编辑
   - 状态显示：`生成中...` → `完成`

4. **视频生成**
   - 点击"视频生成"按钮后触发
   - 调用Sora 2大模型（可配置）
   - 基于商品图和脚本生成短视频
   - 支持指定语种，可选带/不带字幕
   - 状态显示：`生成中...` → `完成`

#### 3.2.4 输出项
| 字段 | 类型 | 说明 |
|------|------|------|
| 白底图 | 图片列表 | 与输入数量一致，每张原图对应一张白底图 |
| 商品图 | 图片列表 | 每张白底图生成5-7张，总共5*N到7*N张 |
| 视频脚本 | 文本列表 | 指定条数，每条可编辑 |
| 短视频 | 视频 | 一个MP4文件，1080p，指定时长和语种 |

#### 3.2.5 进度显示
- 实时显示各步骤进度
- 支持取消任务
- 任务失败显示错误信息
- 支持重试失败步骤

---

### 3.3 功能二：视频本地化处理

#### 3.3.1 功能描述
用户上传视频，AI自动识别音频、去除字幕和音频，生成多语言版本视频，实现字幕和口型同步。

#### 3.3.2 输入项
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| 原始视频 | 视频 | 是 | 最大500MB，格式：MP4/MOV |
| 目标语种 | 下拉选择 | 是 | 支持中文、英文、日文、韩文等 |
| 是否生成字幕 | 布尔 | 是 | 默认：是 |
| 是否生成音频 | 布尔 | 是 | 默认：是 |

#### 3.3.3 操作流程

**步骤1：去除处理**
点击"去除按钮"后，系统按以下流程处理：

1. **音频识别**
   - 调用Whisper API
   - 识别视频中的语音内容
   - 转换为中文文本
   - 显示在编辑框中，支持人工修改
   - 状态显示：`识别中...` → `完成`

2. **去除字幕**
   - 使用FFmpeg滤镜去除视频中的硬字幕
   - 生成无字幕版本视频
   - 状态显示：`处理中...` → `完成`

3. **去除音频**
   - 提取视频画面，去除原音频
   - 生成静音视频
   - 状态显示：`处理中...` → `完成`

4. **预览和下载**
   - 处理完成后，视频可在线预览
   - 支持下载处理后的视频
  。状态显示：`可预览` | `可下载`

**步骤2：生成新语言版本**
点击"生成按钮"后，系统按以下流程处理：

1. **翻译文本**
   - 基于中文识别结果
   - 翻译为目标语种
   - 保留时间戳和分段信息
   - 状态显示：`翻译中...` → `完成`

2. **生成目标语言音频**
   - 调用TTS API（ElevenLabs/Azure）
   - 根据翻译文本生成音频
   - 匹配原视频时长和节奏
   - 状态显示：`生成中...` → `完成`

3. **生成字幕文件**
   - 基于翻译文本生成SRT/ASS字幕
   - 根据目标语种调整字体和样式
   - 状态显示：`生成中...` → `完成`

4. **口型同步**
   - 调用自建Wav2Lip模型
   - 根据新音频调整视频中人物口型
   - 状态显示：`同步中...` → `完成`

5. **合成最终视频**
   - 合成视频画面 + 新音频 + 字幕
   - 确保字幕和时间轴精准对齐
   - 状态显示：`合成中...` → `完成`

#### 3.3.4 输出项
| 字段 | 类型 | 说明 |
|------|------|------|
| 中文识别文本 | 文本 | 可编辑 |
| 去除字幕后的视频 | 视频 | 可预览和下载 |
| 目标语种翻译文本 | 文本 | 自动翻译 |
| 最终视频 | 视频 | 目标语种字幕和音频版本 |

#### 3.3.5 进度显示
- 同功能一，实时进度和错误提示

---

### 3.4 管理员配置模块

#### 3.4.1 AI模型配置
**功能描述：** 管理员可以配置和更换各个AI服务的API Key和模型ID。

**配置项：**

| 服务 | 配置项 | 说明 |
|------|--------|------|
| Nano Banana 2 | API Key、模型ID | 用于商品图生成 |
| Gemini 3.1 | API Key、模型ID | 用于视频脚本生成 |
| Sora 2 | API Key、模型ID | 用于短视频生成 |
| Whisper | API Key | 用于音频识别 |
| TTS | API Key、语音ID | 用于音频生成 |
| rembg | 服务URL | 自建服务地址 |
| Wav2Lip | 服务URL | 自建服务地址 |

**操作：**
- 新增/编辑/删除配置
- 测试连接有效性
- 启用/禁用某个配置
- 查看配置历史记录

#### 3.4.2 数据查看
**功能描述：** 管理员可以查看所有用户的项目和内容。

**查看维度：**
- 按用户筛选
- 按项目类型筛选（内容生成/视频本地化）
- 按时间范围筛选
- 按状态筛选（处理中/完成/失败）

**显示内容：**
- 用户信息
- 项目详情
- 处理结果
- 耗时统计

#### 3.4.3 使用统计
**功能描述：** 查看系统使用情况和成本统计。

**统计指标：**
- 用户活跃度（DAU/MAU）
- 项目创建数量趋势
- AI API调用次数
- 各功能使用频率
- 存储空间使用量
- 估算成本

**报表类型：**
- 今日概览
- 本月趋势
- 历史对比

#### 3.4.4 用户管理
**功能描述：** 管理员可以管理系统用户。

**操作：**
- 查看用户列表
- 创建新用户
- 禁用/启用用户
- 删除用户
- 重置用户密码
- 设置用户角色

---

## 4. 技术架构

### 4.1 整体架构图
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

           第三方AI服务集成
    - Nano Banana 2 (商品图)
    - Gemini 3.1 (脚本)
    - Sora 2 (视频)
    - Whisper (音频识别)
    - TTS (语音合成)
```

### 4.2 技术栈

#### 前端
- **框架：** Next.js 14+ (App Router)
- **语言：** TypeScript
- **样式：** TailwindCSS + shadcn/ui
- **状态管理：** React Query (TanStack Query)
- **表单：** React Hook Form + Zod
- **部署：** Cloudflare Pages

#### 后端
- **运行时：** Cloudflare Workers
- **语言：** TypeScript
- **数据库：** Cloudflare D1 (SQLite)
- **对象存储：** Cloudflare R2
- **队列：** Cloudflare Queues
- **缓存：** Cloudflare KV
- **部署：** wrangler CLI

#### AI模型服务
- **运行时：** Python 3.11
- **框架：** FastAPI
- **部署：** Docker + GPU服务器
- **模型：**
  - rembg（白底图处理）
  - Wav2Lip（口型同步）

#### 第三方AI服务
- **商品图生成：** Nano Banana 2 API
- **脚本生成：** Gemini 3.1 API
- **视频生成：** Sora 2 API
- **音频识别：** Whisper API
- **语音合成：** ElevenLabs/Azure TTS API

---

## 5. 非功能需求

### 5.1 性能
- 页面加载时间 < 2秒
- API响应时间 < 500ms（非AI任务）
- AI任务最长等待时间 < 5分钟
- 支持100并发用户

### 5.2 安全
- 密码加密存储（bcrypt）
- JWT Token认证
- HTTPS加密传输
- API Key加密存储
- 用户数据隔离（行级安全）
- SQL注入防护
- XSS防护

### 5.3 可用性
- 系统可用性 > 99%
- 任务失败自动重试（最多3次）
- 优雅降级处理
- 友好的错误提示

### 5.4 可扩展性
- 模块化架构
- AI模型配置化
- 支持水平扩展
- 数据库支持迁移到PostgreSQL

### 5.5 可维护性
- 代码注释完整
- 统一错误处理
- 日志记录完整
- 监控和告警

### 5.6 用户体验
- 响应式设计（支持桌面端和移动端）
- 实时进度反馈
- 操作引导清晰
- 支持撤销/重做
- 快捷键支持

---

## 6. MVP范围定义

### 6.1 包含功能 ✅

#### 核心功能
- ✅ 用户注册/登录
- ✅ 权限隔离（员工/管理员）
- ✅ 功能一：AI内容生成（完整流程）
  - ✅ 1-15张产品图片上传
  - ✅ 白底图处理
  - ✅ 商品图生成（5-7张）
  - ✅ 视频脚本生成（可编辑）
  - ✅ 短视频生成（可选字幕）
- ✅ 功能二：视频本地化（完整流程）
  - ✅ 音频识别转中文
  - ✅ 去除字幕和音频
  - ✅ 生成目标语种视频
  - ✅ 字幕和口型同步
- ✅ 管理员配置界面
  - ✅ AI模型配置
  - ✅ 数据查看
  - ✅ 用户管理

#### 基础功能
- ✅ 文件上传/下载
- ✅ 图片预览
- ✅ 视频预览
- ✅ 进度显示
- ✅ 错误提示
- ✅ 任务重试

### 6.2 不包含功能 ❌

**MVP阶段暂不实现：**
- ❌ 邮箱验证
- ❌ 密码找回
- ❌ 两步验证（2FA）
- ❌ 批量操作
- ❌ 模板管理
- ❌ 使用统计报表
- ❌ 成本估算
- ❌ API开放平台
- ❌ Webhook通知
- ❌ 协作功能
- ❌ 移动端原生App

### 6.3 技术约束
- MVP阶段使用Cloudflare D1（SQLite）
- 后续可迁移到PostgreSQL
- GPU服务器使用单节点部署
- AI服务调用次数不设上限（靠成本控制）

---

## 7. 数据模型

### 7.1 数据库表结构

```sql
-- 用户表
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  email TEXT,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('employee', 'admin')),
  is_active BOOLEAN DEFAULT true,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

-- 项目表
CREATE TABLE projects (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  type TEXT NOT NULL CHECK (type IN ('content_gen', 'video_localize')),
  status TEXT NOT NULL DEFAULT 'pending',
  config TEXT NOT NULL, -- JSON: 包含所有输入参数
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  completed_at INTEGER
);

-- 内容生成记录表
CREATE TABLE content_generations (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id),
  input_image_urls TEXT NOT NULL, -- JSON数组
  white_bg_image_urls TEXT, -- JSON数组
  product_image_urls TEXT, -- JSON数组（5-7张/原图）
  scripts TEXT, -- JSON数组，每个脚本可编辑
  video_url TEXT,
  subtitle_url TEXT, -- SRT文件
  metadata TEXT, -- JSON: 处理耗时、模型版本等
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

-- 视频本地化记录表
CREATE TABLE video_localizations (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id),
  original_video_url TEXT NOT NULL,
  transcript TEXT, -- 中文识别文本
  transcript_edited TEXT, -- 编辑后的中文文本
  processed_video_url TEXT, -- 去除字幕/音频后的视频
  target_lang TEXT NOT NULL, -- 目标语种
  translated_text TEXT, -- 翻译后的文本
  final_video_url TEXT, -- 最终合成视频
  subtitle_url TEXT, -- 字幕文件
  metadata TEXT, -- JSON: 处理耗时、模型版本等
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

-- AI模型配置表
CREATE TABLE ai_model_configs (
  id TEXT PRIMARY KEY,
  model_type TEXT NOT NULL, -- 'product_image', 'script', 'video', 'whisper', 'tts', 'rembg', 'lipsync'
  provider TEXT NOT NULL, -- 服务提供商名称
  api_key TEXT,
  model_id TEXT,
  service_url TEXT, -- 自建服务URL
  is_active BOOLEAN DEFAULT true,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

-- 任务队列表（用于追踪异步任务）
CREATE TABLE task_queue (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id),
  task_type TEXT NOT NULL, -- 'remove_bg', 'gen_product_images', 'gen_script', 'gen_video', 'transcribe', 'translate', 'sync_lips'
  status TEXT NOT NULL DEFAULT 'pending', -- 'pending', 'processing', 'completed', 'failed'
  retry_count INTEGER DEFAULT 0,
  error_message TEXT,
  created_at INTEGER NOT NULL,
  started_at INTEGER,
  completed_at INTEGER
);

-- 文件记录表（用于追踪存储的文件）
CREATE TABLE files (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES projects(id),
  file_type TEXT NOT NULL, -- 'input_image', 'white_bg_image', 'product_image', 'video', 'subtitle', 'transcript'
  file_url TEXT NOT NULL, -- R2 URL
  file_size INTEGER, -- 文件大小（字节）
  file_metadata TEXT, -- JSON: 宽度、高度、时长等
  created_at INTEGER NOT NULL
);

-- 索引优化
CREATE INDEX idx_projects_user_id ON projects(user_id);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_projects_type ON projects(type);
CREATE INDEX idx_content_generations_project_id ON content_generations(project_id);
CREATE INDEX idx_video_localizations_project_id ON video_localizations(project_id);
CREATE INDEX idx_task_queue_status ON task_queue(status);
CREATE INDEX idx_task_queue_project_id ON task_queue(project_id);
CREATE INDEX idx_files_project_id ON files(project_id);
```

### 7.2 数据示例

#### content_generations.config 示例
```json
{
  "productImages": ["image1.jpg", "image2.jpg"],
  "productName": "智能手表Pro",
  "language": "zh-CN",
  "scriptCount": 5,
  "videoDuration": 15,
  "withSubtitles": true
}
```

#### video_localizations.config 示例
```json
{
  "originalVideo": "video.mp4",
  "targetLanguage": "en-US",
  "generateSubtitles": true,
  "generateAudio": true
}
```

---

## 8. API接口设计

### 8.1 认证相关

#### POST /api/auth/register
**注册新用户**
```json
Request:
{
  "username": "user123",
  "password": "password123",
  "email": "user@example.com"
}

Response:
{
  "success": true,
  "data": {
    "userId": "user_xxx",
    "username": "user123",
    "role": "employee"
  }
}
```

#### POST /api/auth/login
**用户登录**
```json
Request:
{
  "username": "user123",
  "password": "password123"
}

Response:
{
  "success": true,
  "data": {
    "token": "jwt_token",
    "user": {
      "id": "user_xxx",
      "username": "user123",
      "role": "employee"
    }
  }
}
```

### 8.2 内容生成相关

#### POST /api/content-generation/create
**创建内容生成项目**
```json
Request:
{
  "productImages": ["file1.jpg", "file2.jpg"], // 1-15个
  "productName": "智能手表Pro",
  "language": "zh-CN",
  "scriptCount": 5,
  "videoDuration": 15,
  "withSubtitles": true
}

Response:
{
  "success": true,
  "data": {
    "projectId": "proj_xxx",
    "status": "pending",
    "message": "任务已创建，开始处理"
  }
}
```

#### GET /api/content-generation/:projectId
**获取项目详情**
```json
Response:
{
  "xsuccess": true,
  "data": {
    "id": "proj_xxx",
    "status": "processing",
    "progress": {
      "step": "generating_scripts",
      "current": 3,
      "total": 5,
      "message": "正在生成视频脚本..."
    },
    "results": {
      "whiteBgImages": ["url1", "url2"],
      "productImages": ["url1", "url2", ...],
      "scripts": ["脚本1", "脚本2", ...],
      "videoUrl": null
    }
  }
}
```

#### PUT /api/content-generation/:projectId/scripts
**编辑视频脚本**
```json
Request:
{
  "scripts": ["编辑后的脚本1", "编辑后的脚本2", ...]
}

Response:
{
  "success": true,
  "data": {
    "message": "脚本已更新"
  }
}
```

#### POST /api/content-generation/:projectId/generate-video
**生成视频**
```json
Request:
{
  "scriptIndex": 0, // 选择第几条脚本
  "withSubtitles": true
}

Response:
{
  "success": true,
  "data": {
    "message": "视频生成任务已开始",
    "taskId": "task_xxx"
  }
}
```

### 8.3 视频本地化相关

#### POST /api/video-localization/create
**创建视频本地化项目**
```json
Request:
{
  "video": "video.mp4",
  "targetLanguage": "en-US",
  "generateSubtitles": true,
  "generateAudio": true
}

Response:
{
  "success": true,
  "data": {
    "projectId": "proj_xxx",
    "status": "pending"
  }
}
```

#### POST /api/video-localization/:projectId/remove
**去除字幕和音频**
```json
Response:
{
  "success": true,
  "data": {
    "taskId": "task_xxx",
    "message": "去除任务已开始"
  }
}
```

#### GET /api/video-localization/:projectId/transcript
**获取识别文本**
```json
Response:
{
  "success": true,
  "data": {
    "transcript": "识别的中文文本...",
    "status": "completed"
  }
}
```

#### PUT /api/video-localization/:projectId/transcript
**编辑识别文本**
```json
Request:
{
  "transcript": "编辑后的中文文本..."
}

Response:
{
  "success": true,
  "data": {
    "message": "文本已更新"
  }
}
```

#### POST /api/video-localization/:projectId/generate
**生成目标语种视频**
```json
Response:
{
  "success": true,
  "data": {
    "taskId": "task_xxx",
    "message": "生成任务已开始"
  }
}
```

### 8.4 管理员相关

#### GET /api/admin/projects
**获取所有项目（管理员）**
```
Query Params:
- userId: 用户ID（可选）
- type: 项目类型（可选）
- status: 状态（可选）
- page: 页码
- limit: 每页数量

Response:
{
  "success": true,
  "data": {
    "projects": [...],
    "total": 100,
    "page": 1,
    "limit": 20
  }
}
```

#### POST /api/admin/ai-config
**`配置AI模型**
```json
Request:
{
  "modelType": "product_image",
  "provider": "nano_banana_2",
  "apiKey": "xxx",
  "modelId": "xxx",
  "isActive": true
}

Response:
{
  "success": true,
  "data": {
    "configId": "config_xxx",
    "message": "配置已保存"
  }
}
```

#### GET /api/admin/ai-config
**获取AI模型配置**
```json
Response:
{
  "success": true,
  "data": {
    "productImage": {...},
    "script": {...},
    "video": {...},
    "whisper": {...},
    "tts": {...},
    "rembg": {...},
    "lipsync": {...}
  }
}
```

#### GET /api/admin/stats
**获取系统统计**
```json
Response:
{
  "success": true,
  "data": {
    "today": {
      "activeUsers": 10,
      "projectsCreated": 25,
      "apiCalls": 1500
    },
    "thisMonth": {
      "activeUsers": 150,
      "projectsCreated": 300,
      "apiCalls": 45000
    }
  }
}
```

### 8.5 文件相关

#### POST /api/upload
**上传文件**
```
Content-Type: multipart/form-data
file: [binary]

Response:
{
  "success": true,
  "data": {
    "fileId": "file_xxx",
    "url": "https://r2.com/file_xxx",
    "size": 1024000,
    "mimeType": "image/jpeg"
  }
}
```

#### GET /api/files/:fileId
**下载文件**
```
Response: Binary file
```

---

## 9. 验收标准

### 9.1 用户认证
- ✅ 用户可以注册新账号
- ✅ 用户可以成功登录
- ✅ 登录后获得有效Token
- ✅ 普通员工只能看到自己的项目
- ✅ 管理员可以看到所有项目

### 9.2 功能一：内容生成
- ✅ 支持上传1-15张图片
- ✅ 图片大小限制（最大10MB）
- ✅ 每张图片生成白底图
- ✅ 每张白底图生成5-7张商品图
- ✅ AI生成视频脚本（可编辑）
- ✅ 生成的视频支持选择字幕
- ✅ 进度实时显示
- ✅ 任务失败可重试

### 9.3 功能二：视频本地化
- ✅ 上传视频（最大500MB）
- ✅ 音频识别转中文（可编辑）
- ✅ 成功去除字幕
- ✅ 成功去除音频
- ✅ 生成目标语种翻译
- ✅ 生成目标语种音频
- ✅ 字幕与时间轴精确对齐
- ✅ 口型与音频同步
- ✅ 最终视频可预览和下载

### 9.4 管理员配置
- ✅ 可以配置AI模型API Key
- ✅ 可以更换模型
- ✅ 配置立即生效
- ✅ 可以测试API连接
- ✅ 可以查看所有用户数据

### 9.5 性能要求
- ✅ 页面加载 < 2秒
- ✅ 非AI API响应 < 500ms
- ✅ 支持文件断点续传

### 9.6 安全要求
- ✅ 密码加密存储
- ✅ Token过期自动刷新
- ✅ 跨用户数据隔离
- ✅ API Key加密存储

---

## 附录

### A. 术语表
- **rembg**: 开源背景移除模型
- **Nano Banana 2**: 商用图像生成AI模型
- **Gemini 3.1**: Google的多模态大语言模型
- **Sora 2**: OpenAI的视频生成模型
- **Whisper**: OpenAI的音频识别模型
- **Wav2Lip**: 口型同步模型
- **TTS**: 文本转语音服务

### B. 参考资料
- Cloudflare Workers文档: https://developers.cloudflare.com/workers/
- Next.js文档: https://nextjs.org/docs
- rembg文档: https://github.com/danielgatis/rembg
- Wav2Lip文档: https://github.com/Rudrabha/Wav2Lip

### C. 变更记录
| 日期 | 版本 | 变更内容 | 作者 |
|------|------|----------|------|
| 2026-03-16 | v1.0 | 初始版本，完成MVP需求定义 | 产品团队 |

---

**文档状态：** ✅ 已完成
**审核状态：** ⏳ 待审核
**批准状态：** ⏳ 待批准
