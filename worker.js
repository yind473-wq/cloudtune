import { onRequestGet } from "./functions/api/resolve.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/resolve") {
      if (request.method !== "GET") return new Response("Method not allowed", { status: 405, headers: { Allow: "GET" } });
      return onRequestGet({ request });
    }
    return env.ASSETS.fetch(request);
  }
};
