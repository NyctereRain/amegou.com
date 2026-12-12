import { proxyToOrigin } from "../_lib/proxy.js";

// /data/* —— 每日导出的 JSON，缓存 60 秒
export function onRequest(context) {
  return proxyToOrigin(context, { sMaxAge: 60 });
}
