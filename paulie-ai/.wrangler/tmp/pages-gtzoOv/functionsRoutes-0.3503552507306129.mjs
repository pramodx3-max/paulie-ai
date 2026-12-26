import { onRequestGet as __api_search_js_onRequestGet } from "/Users/apple/paulie-ai-final/paulie-ai/functions/api/search.js"
import { onRequestPost as __api_search_js_onRequestPost } from "/Users/apple/paulie-ai-final/paulie-ai/functions/api/search.js"

export const routes = [
    {
      routePath: "/api/search",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api_search_js_onRequestGet],
    },
  {
      routePath: "/api/search",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_search_js_onRequestPost],
    },
  ]