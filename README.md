# amegou.com

个人站点：主页 + 博客 + 设计系统，托管在 Cloudflare Pages。

功能页面不在这里：招聘工具是独立子域名 **aijd.amegou.com**（VPS 上的 Caddy），
两者只共享设计系统，部署与故障互不影响。

## 结构

```
index.html          主页
blog/               博客列表 + 每篇文章一个目录（见 blog/README.md）
assets/             设计系统：tokens / base / components / 页面样式 / 字体
_headers            Pages 响应头
_redirects          Pages 重定向
```

## 域名分工

```
amegou.com        → Cloudflare Pages（主页、博客、assets）
www.amegou.com    → 同一 Pages 项目
aijd.amegou.com   → VPS（招聘工具整站 + /data 数据）
admin.amegou.com  → VPS（控制台，IP 白名单）
```

## 本地预览

```bash
python3 -m http.server 8787      # 纯静态部分（主页、博客）
# http://127.0.0.1:8787
```


不要直接双击 `index.html`：`/assets/...` 这类根路径引用需要 HTTP 服务。

## 部署（Cloudflare Pages）

推送到 `NyctereRain/amegou.com` 的 `main` 分支（包括合并 PR）后，Cloudflare Pages 会自动构建并发布到 `amegou` 项目。无需手动上传，也无需在 GitHub 存储 Cloudflare Token。

| 配置项 | 值 |
|---|---|
| 生产分支 | `main` |
| 框架预设 | None |
| 根目录 | 仓库根目录 |
| 输出目录 | `dist` |

Pages 构建命令在全新的工作目录中运行，只复制站点所需的文件和目录，并检查主页和博客入口。

```sh
mkdir dist && cp -R index.html assets blog robots.txt sitemap.xml _headers _redirects dist/ && test -s dist/index.html && test -s dist/blog/index.html
```

新增顶层静态资源时，请同步更新 Pages 的构建命令。可在 Workers 和 Pages → amegou → 部署中按提交号查看构建结果。先核对 [Pages 默认域名](https://amegou.pages.dev/)，再检查 [主页](https://amegou.com/)、[博客](https://amegou.com/blog/) 和 [www](https://www.amegou.com/)。

## 设计系统

`assets/` 是**全站唯一的设计来源**，也被 `ai-jd-collection` 在部署时同步过去使用。

- 改颜色/字体/间距：只改 `assets/tokens.css`
- 加新页面：按 `fonts → tokens → base → components → page.css` 顺序引用
- 字体是 Latin subset（Fraunces / Newsreader / Jost，OFL），中文走系统字体回退
