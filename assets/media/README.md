# 素材目录 (`assets/media/`)

将真实的图片、视频或简历 PDF 放入本目录后，按需修改配置文件即可自动替换页面上的内置极简线框/模拟画面，无需修改任何 HTML 代码。

## 1. 主画廊与灯箱素材（编辑 `data/site-config.js`）
- **企业官网前端开发** (`projects.web.media`):
  - `coverImage`: `"assets/media/web-cover.png"`
  - `desktopImage`: `"assets/media/web-desktop.png"`
  - `mobileImage`: `"assets/media/web-mobile.png"`
  - `liveUrl`: `"https://你的官网链接"`
- **AI 公司代码宣传片** (`projects.codeVideo.media`):
  - `coverImage`: `"assets/media/code-video-cover.jpg"`
  - `videoSrc`: `"assets/media/code-promo.mp4"`（建议 H.264 编码 MP4，控制在 20MB 以内以适配 GitHub Pages）
- **国际展会主视觉海报** (`projects.poster.media`):
  - `coverImage`: `"assets/media/posters-cover.jpg"`
  - `posterImages`: `["assets/media/poster-cphi.jpg", "assets/media/poster-interphex.jpg"]`
- **国际展会现场剪辑** (`projects.expoVideo.media`):
  - `coverImage`: `"assets/media/expo-cover.jpg"`
  - `videoSrc`: `"assets/media/expo-recap.mp4"`
- **个人简历 PDF** (`profile.links.resumePdf`):
  - `resumePdf`: `"assets/media/resume.pdf"`

## 2. 领英模拟信息流素材（编辑 `data/linkedin-data.js`）
- 短视频帖：`videoSrc: "assets/media/li-post-1.mp4"`
- 图文帖：`imageSrc: "assets/media/li-interphex.jpg"`
- 文档轮播帖：`slideImages: ["assets/media/slide-1.png", "assets/media/slide-2.png", ...]`
