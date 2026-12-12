# Blogs

纯静态，无构建。每篇文章一个目录，手写 HTML。

## 目录约定

```
blog/
├─ index.html          列表页（手动维护，追加一个 <a class="post-row">）
├─ _template/          新文章的模板，复制后改名
│  └─ index.html
└─ your-slug/
   └─ index.html
```

## 新增一篇

1. `cp -r blog/_template blog/your-slug`，改 `index.html` 里的标题、日期、正文
2. 打开 `blog/index.html`，把注释里的 `<a class="post-row">` 复制一份到 `#posts` 开头，改日期、标题、摘要、链接
3. 顶部 `共 N 篇` 数字同步 +1
4. 本地 `make serve`（或任意静态服务器）看一眼，提交

## 为什么不用 Markdown 构建

这个站点的原则是**零构建、可直接托管**：任何静态托管（Cloudflare Pages / GitHub Pages / 任意 nginx）都能直接跑，克隆下来双击就能看。

代价是列表要手写。文章量到 30 篇以上再考虑加一个 `build.py` 扫描目录生成列表——那时再引入构建是划算的，现在不是。

## 写作约定

- 标题和正文用中文，代码/命令用等宽
- 首段就是摘要：讲清楚这篇文章解决什么问题
- 每篇给 2–3 个标签，列表页和 `<meta name="keywords">` 共用
- 内部链接用根路径（`/jd/`），不用相对路径
