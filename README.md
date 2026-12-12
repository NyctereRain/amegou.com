# amegou.com

个人站点：主页 + 博客 + 设计系统。纯静态，零构建，托管在 Cloudflare Pages。

## 结构

```
index.html          主页
blog/               博客列表 + 每篇文章一个目录（见 blog/README.md）
assets/             设计系统：tokens / base / components / 页面样式 / 字体
_headers            Cloudflare Pages 响应头（缓存与安全）
_redirects          Cloudflare Pages 重定向
```

## 本地预览

```bash
python3 -m http.server 8787
# 打开 http://127.0.0.1:8787
```

不要直接双击 `index.html`：`/assets/...` 这类根路径引用需要 HTTP 服务。

## 部署（Cloudflare Pages）

| 配置项 | 值 |
|---|---|
| 框架预设 | None |
| 构建命令 | 留空 |
| 输出目录 | `/` |
| 环境变量 | 无 |

域名 `amegou.com` 在 Pages → Custom domains 里绑定；DNS 由 Cloudflare 托管后会自动加 CNAME。
`/jd/` 是另一个仓库（AI JD Collection）部署在 VPS 上的子路径，由 VPS 的 Caddy 处理，Pages 不负责。

## 设计系统

`assets/` 是**全站唯一的设计来源**，也被 `ai-jd-collection` 在部署时同步过去使用。

- 改颜色/字体/间距：只改 `assets/tokens.css`
- 加新页面：按 `fonts → tokens → base → components → page.css` 顺序引用
- 字体是 Latin subset（Fraunces / Newsreader / Jost，OFL），中文走系统字体回退
