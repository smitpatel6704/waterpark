globalThis.__nitro_main__ = import.meta.url;
import { i as HTTPError, n as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y\"",
		"mtime": "2026-12-12T08:55:34.045Z",
		"size": 20373,
		"path": "../public/favicon.ico"
	},
	"/icon-512.png": {
		"type": "image/png",
		"etag": "\"b9d2-mq7F5vnP8ykRpTQRXD8j/ewPpU0\"",
		"mtime": "2026-12-12T08:55:34.047Z",
		"size": 47570,
		"path": "../public/icon-512.png"
	},
	"/icon-192.png": {
		"type": "image/png",
		"etag": "\"377b-wxhm4RY9DQWTmJAMRJsxdhtgQ30\"",
		"mtime": "2026-12-12T08:55:34.046Z",
		"size": 14203,
		"path": "../public/icon-192.png"
	},
	"/manifest.json": {
		"type": "application/json",
		"etag": "\"23b-zdmL2mHokL+lgzKxyUiaxYrWKps\"",
		"mtime": "2026-12-12T08:55:34.047Z",
		"size": 571,
		"path": "../public/manifest.json"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"e4-ad5I7S0FVa1LN7NHbfGzCUR/mrA\"",
		"mtime": "2026-12-12T08:55:34.048Z",
		"size": 228,
		"path": "../public/robots.txt"
	},
	"/sitemap.xml": {
		"type": "application/xml",
		"etag": "\"28a-Nz+EsWpbUFX/sFKv5s3BcxRMiPo\"",
		"mtime": "2026-12-12T08:55:34.048Z",
		"size": 650,
		"path": "../public/sitemap.xml"
	},
	"/og-image.png": {
		"type": "image/png",
		"etag": "\"d8fa-kh1OfHR7UTGmqiHvWiAosfcE1iY\"",
		"mtime": "2026-12-12T08:55:34.049Z",
		"size": 55546,
		"path": "../public/og-image.png"
	},
	"/models/walk.glb": {
		"type": "model/gltf-binary",
		"etag": "\"1188c-0xV3fiOFxkR4uSQECF49zBbo8Nk\"",
		"mtime": "2026-12-12T08:55:34.047Z",
		"size": 71820,
		"path": "../public/models/walk.glb"
	},
	"/models/idle.glb": {
		"type": "model/gltf-binary",
		"etag": "\"28f5c-0P6bfA9SUjiWTuL2HkfC+XSKNlM\"",
		"mtime": "2026-12-12T08:55:34.048Z",
		"size": 167772,
		"path": "../public/models/idle.glb"
	},
	"/assets/aquatown_logo-D1ngla0A.png": {
		"type": "image/png",
		"etag": "\"1838e-ASbu6yUODHwVNHzrbLv9onTg/Io\"",
		"mtime": "2026-12-12T08:55:33.889Z",
		"size": 99214,
		"path": "../public/assets/aquatown_logo-D1ngla0A.png"
	},
	"/assets/rolldown-runtime-hePW80VL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cc-fA8td6k29UVF6JoPfhOPkceTK1M\"",
		"mtime": "2026-12-12T08:55:33.889Z",
		"size": 716,
		"path": "../public/assets/rolldown-runtime-hePW80VL.js"
	},
	"/assets/index-DgI6u-p9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5d13a-ny/2dtWojwK03o7h/hX1SUm8+Bg\"",
		"mtime": "2026-12-12T08:55:33.888Z",
		"size": 381242,
		"path": "../public/assets/index-DgI6u-p9.js"
	},
	"/timeline-construction.png": {
		"type": "image/png",
		"etag": "\"f79a9-AXARMHJjC/fAIhUsRL0q/1GqI88\"",
		"mtime": "2026-12-12T08:55:34.063Z",
		"size": 1014185,
		"path": "../public/timeline-construction.png"
	},
	"/timeline-research.png": {
		"type": "image/png",
		"etag": "\"d8af6-urYPki4Hqmg9ZTy6WXELfF62pgE\"",
		"mtime": "2026-12-12T08:55:34.083Z",
		"size": 887542,
		"path": "../public/timeline-research.png"
	},
	"/assets/styles-C6dXZGjA.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"3a1f1-14XL0t/A8DrA0CEbqZkKgf+6xCQ\"",
		"mtime": "2026-12-12T08:55:33.889Z",
		"size": 238065,
		"path": "../public/assets/styles-C6dXZGjA.css"
	},
	"/timeline-dubai.png": {
		"type": "image/png",
		"etag": "\"e2580-QO7usLfFNjIo3qxAkNQwI+YEUGo\"",
		"mtime": "2026-12-12T08:55:34.084Z",
		"size": 927104,
		"path": "../public/timeline-dubai.png"
	},
	"/timeline-vision.png": {
		"type": "image/png",
		"etag": "\"e8c12-I823WsWc69L2lcABhlks13a7U+8\"",
		"mtime": "2026-12-12T08:55:34.084Z",
		"size": 953362,
		"path": "../public/timeline-vision.png"
	},
	"/timeline-future.png": {
		"type": "image/png",
		"etag": "\"10c511-l7XHm9ZLUkQpX0lhP48rQGjNDig\"",
		"mtime": "2026-12-12T08:55:34.064Z",
		"size": 1099025,
		"path": "../public/timeline-future.png"
	},
	"/timeline-opening.png": {
		"type": "image/png",
		"etag": "\"135ba5-vc3jdM0TNVFW/lUVeH+x3fcKt4Q\"",
		"mtime": "2026-12-12T08:55:34.067Z",
		"size": 1268645,
		"path": "../public/timeline-opening.png"
	},
	"/models/walker.glb": {
		"type": "model/gltf-binary",
		"etag": "\"147eb0-Rr1LiNYYH9eToVuZ2edZlfJRz3U\"",
		"mtime": "2026-12-12T08:55:34.064Z",
		"size": 1343152,
		"path": "../public/models/walker.glb"
	},
	"/assets/maptiler-sdk-BOxESDqt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1670fe-v3P2BAaJ5ZRvDUHIGfr8jqQFwXQ\"",
		"mtime": "2026-12-12T08:55:33.889Z",
		"size": 1470718,
		"path": "../public/assets/maptiler-sdk-BOxESDqt.js"
	},
	"/assets/routes-BeNqwxIi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14520e-XTfNXwwhGiwDyVbSu72vNzp29d8\"",
		"mtime": "2026-12-12T08:55:33.889Z",
		"size": 1331726,
		"path": "../public/assets/routes-BeNqwxIi.js"
	},
	"/assets/aqua_town_park_overlay-CKE7hlR7.png": {
		"type": "image/png",
		"etag": "\"1e887c-cg1aS0emwdJqnYh+CCAs1arYkqM\"",
		"mtime": "2026-12-12T08:55:33.889Z",
		"size": 2001020,
		"path": "../public/assets/aqua_town_park_overlay-CKE7hlR7.png"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_V6DDgW = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_V6DDgW
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
