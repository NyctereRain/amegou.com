# amegou.com

个人站点：主页 + 博客 + 设计系统，托管在 Cloudflare Pages。
`/jd/` 与 `/data/` 通过 Pages Functions 反代到 VPS（招聘工具在那边跑）。

## 结构

```
index.html          主页
blog/               博客列表 + 每篇文章一个目录（见 blog/README.md）
assets/             设计系统：tokens / base / components / 页面样式 / 字体
functions/
├─ _lib/proxy.js    边缘反代逻辑（注入密钥、设置缓存头）
├─ jd/_middleware.js      /jd/*   → VPS
└─ data/_middleware.js    /data/* → VPS
_routes.json        只让上面两个前缀进函数，其余保持纯静态
_headers            Pages 响应头
_redirects          Pages 重定向
```

## 请求怎么分流

```
浏览器 → amegou.com（CF 边缘）
           ├─ /jd/*   ┐
           ├─ /data/* ┴→ Pages Function → VPS（Caddy）
           └─ 其余      → Pages 静态快照
```

## 本地预览

```bash
python3 -m http.server 8787      # 纯静态部分（主页、博客）
# http://127.0.0.1:8787
```

函数需要 wrangler：

```bash
npx wrangler pages dev . --port 8788 \
  --binding ORIGIN=https://origin.amegou.com \
  --binding ORIGIN_SECRET=dev-secret
```

不要直接双击 `index.html`：`/assets/...` 这类根路径引用需要 HTTP 服务。

## 部署（Cloudflare Pages）

| 配置项 | 值 |
|---|---|
| 框架预设 | None |
| 构建命令 | 留空 |
| 输出目录 | `/` |
| 环境变量 `ORIGIN` | `https://origin.amegou.com` |
| 环境变量 `ORIGIN_SECRET` | 与 VPS `/etc/aijd.env` 里的 `AIJD_ORIGIN_SECRET` 一致 |

域名 `amegou.com` 在 Pages → Custom domains 绑定，TLS 自动。

## 设计系统

`assets/` 是**全站唯一的设计来源**，也被 `ai-jd-collection` 在部署时同步过去使用。

- 改颜色/字体/间距：只改 `assets/tokens.css`
- 加新页面：按 `fonts → tokens → base → components → page.css` 顺序引用
- 字体是 Latin subset（Fraunces / Newsreader / Jost，OFL），中文走系统字体回退
