import { onRequestPost, onRequestGet } from "./functions/api/keyword-research.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/keyword-research") {
      if (request.method === "POST") {
        return onRequestPost({ request, env, params: {}, waitUntil: promise => {
          if (typeof ctx !== "undefined" && ctx.waitUntil) ctx.waitUntil(promise);
        }});
      }
      if (request.method === "GET") {
        return onRequestGet({ request, env, params: {} });
      }
      return new Response(JSON.stringify({ error: "Method not allowed." }), {
        status: 405,
        headers: { "content-type": "application/json; charset=utf-8", "allow": "GET, POST" }
      });
    }

    if (url.pathname.startsWith("/api/")) {
      return new Response(JSON.stringify({ error: "API route not found." }), {
        status: 404,
        headers: { "content-type": "application/json; charset=utf-8" }
      });
    }

    return env.ASSETS.fetch(request);
  }
};
