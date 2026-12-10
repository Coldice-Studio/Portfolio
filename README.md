# 沈文松 Cold — 品牌战略运营与 B2B 工具实践作品集

面向 GitHub Pages 设计的零构建、纯静态模块化作品集网站。采用温润画册感 Bento 网格与全局毛玻璃浮层交互（打开看板、领英流与作品预览后点击空白处即可返回），不依赖任何外部 CDN，并支持一键同步本地「行业动态监测」最新数据。

## 目录结构

```text
portfolio-site/
├── index.html                 # 主作品集（浮动顶栏 + 首屏与履历徽章 + 6 张 Bento 作品卡 + 互动履历 + 全局浮层）
├── intel.html                 # 行业动态直链分享页（点空白处返回主页）
├── linkedin.html              # 海外领英流直链分享页（点空白处返回主页）
├── .nojekyll                  # 禁用 Jekyll，加速 GitHub Pages 静态托管
├── assets/
│   ├── css/                   # 模块化 CSS（tokens / portfolio / intel / linkedin）
│   ├── js/                    # 交互逻辑与中英双语切换（i18n / portfolio / intel / linkedin）
│   └── media/                 # 真实图片、视频、公司 Logo（assets/media/logos/）与简历 PDF
├── data/
│   ├── site-config.js         # 个人资料、履历要点、作品说明与真实素材路径（主要编辑此文件）
│   ├── intel-data.js          # 行业动态数据（可由同步脚本自动生成）
│   └── linkedin-data.js       # 领英模拟信息流帖子数据
└── scripts/
    └── sync_intel.py          # 一键将 ../行业动态监测 的最新公开动态同步到 data/intel-data.js
```

## 1. 本地预览

无需安装 Node.js 或构建工具：
- 直接双击打开 `index.html` 即可完整运行（所有数据采用本地 JS 注入，避免 `file://` 跨域问题）；
- 或在当前目录启动本地静态服务：
  ```bash
  python -m http.server 8000
  ```
  浏览器访问 `http://localhost:8000`。

## 2. 替换个人信息与真实作品素材

只需修改 **`data/site-config.js`**：
1. **个人信息与链接**：修改 `profile.name`、`profile.email`、`profile.links.github`、`profile.links.linkedin`；
2. **简历 PDF**：将简历放入 `assets/media/resume.pdf`，并在 `profile.links.resumePdf` 填写 `"assets/media/resume.pdf"`，页面会自动显示下载按钮；
3. **关于与履历**：修改 `about.lead`、`about.experience`、`about.capabilities` 的中英文内容；
4. **作品图片 / 视频**：将真实截图、海报、视频放入 `assets/media/`，在 `projects[*].media` 中填写相对路径，画廊卡片与灯箱会自动从内置极简线框切换为真实图片/视频。详见 `assets/media/README.md`。

## 3. 一键同步「行业动态监测」最新数据

当本地 `../行业动态监测` 运行完新一期抓取后，在 `portfolio-site` 目录下执行：

```bash
python scripts/sync_intel.py
```

可选参数：
```bash
# 同步指定历史批次
python scripts/sync_intel.py --batch 2026-11-30
```

> **安全保障**：同步脚本仅提取公开企业动态与月度复盘文本，绝不读取或复制 `行业动态监测/config.json` 中的任何 API Key 或密钥。

## 4. 部署到 GitHub Pages

由于本目录已独立于 `行业动态监测`，你可以直接将 `portfolio-site` 单独初始化为 GitHub 仓库：

```bash
cd d:\作品集\portfolio-site
git init
git add .
git commit -m "feat: initial portfolio website"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

推送完成后，打开 GitHub 仓库页面：
1. 进入 **Settings → Pages**；
2. 在 **Build and deployment → Source** 中选择 **Deploy from a branch**；
3. 分支选择 **`main`**，目录选择 **`/ (root)`**，点击 **Save**；
4. 等待约 1 分钟，即可通过 `https://<你的用户名>.github.io/<仓库名>/` 访问（或绑定自定义域名）。
