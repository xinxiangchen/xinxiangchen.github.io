# Personal Academic Website (GitHub Pages)

极简现代风学术个人主页（纯 HTML + CSS + JS，零依赖，支持明暗主题与中英双语切换）。

## 目录结构

```text
F:\简历
├── index.html          # 主入口页面（含 7 个板块路由与弹窗）
├── css/
│   └── style.css       # 极简现代风样式（浅色/深色主题 + CV 打印样式）
├── js/
│   ├── data.js             # 公开内容配置文件（推到 GitHub）
│   ├── app.js              # 公开版路由与交互逻辑（5 个公开板块）
│   └── local-private.js    # 仅本地可见的私有模块（笔记 & 归档，已被 .gitignore 忽略，不会推到 GitHub）
└── assets/
    ├── avatar.svg      # 头像占位图（可替换为自己的 avatar.jpg/png）
    └── CV_English.pdf  # 请把你的英文简历放到这个路径
```

## 公开版与本地私有模块

- **线上公开版（GitHub Pages，5 个板块）**：`Home` / `Research` / `Engineering` / `About` / `CV`
- **仅本地可见（`js/local-private.js`）**：`Notes（笔记）` 与 `Archive（归档）`。该文件已写入 `.gitignore`，**既不会进入 Git 提交，也不会把代码或内容推送到 GitHub**。在本地（`localhost` 或直接双击 `index.html`）访问时，可通过页脚的「本地草稿」开关随时在本地展开或隐藏。

## 如何自定义内容

1. 打开 `js/data.js`，替换 `profile`、`featuredWorks`、`research`、`engineering`、`notes`、`archive`、`about`、`cv` 中的占位内容。
2. 将真实头像放到 `assets/` 目录下，并在 `js/data.js` 的 `profile.avatar` 中更新文件名。
3. 将英文简历 PDF 放到 `assets/CV_English.pdf`，网页的“Download PDF”按钮即可直接下载。

## 部署到 GitHub Pages（3 步上线）

1. 在 GitHub 新建一个公开仓库，命名为 **`你的GitHub用户名.github.io`**。
2. 在 `F:\简历` 目录下执行：
   ```powershell
   git init
   git add .
   git commit -m "Initial personal academic website"
   git branch -M main
   git remote add origin https://github.com/你的GitHub用户名/你的GitHub用户名.github.io.git
   git push -u origin main
   ```
3. 打开仓库的 **Settings → Pages**，确认 Source 为 `Deploy from a branch`（`main` 分支 `/ (root)`）。等待 1–2 分钟即可通过 `https://你的GitHub用户名.github.io` 访问。
