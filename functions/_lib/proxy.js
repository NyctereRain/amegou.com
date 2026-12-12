/**
 * 边缘反代：把请求转发到 VPS 源站（origin）。
 *
 * 约定：
 * - env.ORIGIN         源站地址，如 https://origin.amegou.com
 * - env.ORIGIN_SECRET  与 Caddy 共享的密钥，缺这个头源站直接 403
 */

export async function proxyToOrigin(context, { sMaxAge = 60 } = {}) {
  const { request, env } = context;
  const origin = env.ORIGIN;
  if (!origin) {
    return json(500, "ORIGIN 未配置：在 Pages 项目里设置环境变量 ORIGIN（例如 https://origin.amegou.com）");
  }

  const url = new URL(request.url);
  const target = new URL(url.pathname + url.search, origin);

  const headers = new Headers(request.headers);
  headers.delete("cookie");                       // 不把访客 Cookie 带给源站
  headers.set("X-Origin-Secret", env.ORIGIN_SECRET ?? "");
  headers.set("X-Forwarded-Host", url.host);
  headers.set("X-Forwarded-Proto", "https");

  const init = { method: request.method, headers, redirect: "manual" };
  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = request.body;
    init.duplex = "half";
  }

  let upstream;
  try {
    upstream = await fetch(new Request(target, init));
  } catch (err) {
    return json(502, `源站不可达：${err.message}`, { "cache-control": "no-store" });
  }

  const res = new Response(upstream.body, upstream);
  // 让 CF 边缘缓存几十秒，挡住突发流量；浏览器每次回源校验
  res.headers.set("Cache-Control", `public, max-age=0, s-maxage=${sMaxAge}`);
  res.headers.set("X-Proxy-Origin", new URL(origin).host);
  return res;
}

function json(status, message, extra = {}) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...extra,
    },
  });
}
