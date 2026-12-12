import { proxyToOrigin } from "../_lib/proxy.js";

// /jd/* —— 招聘工具页，由 VPS 的 Caddy 提供
export function onRequest(context) {
  return proxyToOrigin(context, { sMaxAge: 60 });
}
