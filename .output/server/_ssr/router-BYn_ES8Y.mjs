import { i as __toESM } from "../_runtime.mjs";
import { a as SITE_NAME, i as SEO_META, n as PARK_LOCATION, o as SITE_URL, r as SEO_JSON_LD, t as OG_IMAGE_URL } from "./seo-DmkbKs2w.mjs";
import { g as require_react, h as require_jsx_runtime } from "../_libs/@react-three/drei+[...].mjs";
import { _ as createFileRoute, b as useRouter, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, v as createRootRouteWithContext, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-BYn_ES8Y.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-C6dXZGjA.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$1 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: SEO_META.title },
			{
				name: "description",
				content: SEO_META.description
			},
			{
				name: "author",
				content: SITE_NAME
			},
			{
				name: "creator",
				content: SITE_NAME
			},
			{
				name: "publisher",
				content: SITE_NAME
			},
			{
				name: "application-name",
				content: SITE_NAME
			},
			{
				name: "apple-mobile-web-app-capable",
				content: "yes"
			},
			{
				name: "apple-mobile-web-app-status-bar-style",
				content: "black-translucent"
			},
			{
				name: "apple-mobile-web-app-title",
				content: SITE_NAME
			},
			{
				name: "format-detection",
				content: "telephone=yes"
			},
			{
				name: "msapplication-TileColor",
				content: "#0082ba"
			},
			{
				name: "msapplication-TileImage",
				content: "/icon-192.png"
			},
			{
				name: "apple-mobile-web-app-capable",
				content: "yes"
			},
			{
				name: "apple-mobile-web-app-status-bar-style",
				content: "black-translucent"
			},
			{
				name: "apple-mobile-web-app-title",
				content: SITE_NAME
			},
			{
				name: "format-detection",
				content: "telephone=yes"
			},
			{
				name: "msapplication-TileColor",
				content: "#0082ba"
			},
			{
				name: "msapplication-TileImage",
				content: "/icon-192.png"
			},
			{
				name: "theme-color",
				content: "#0082ba"
			},
			{
				name: "referrer",
				content: "origin-when-cross-origin"
			},
			{
				property: "og:title",
				content: SEO_META.title
			},
			{
				property: "og:description",
				content: SEO_META.description
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:site_name",
				content: SITE_NAME
			},
			{
				property: "og:locale",
				content: "en_IN"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:site",
				content: SEO_META.twitterHandle
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "dns-prefetch",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "dns-prefetch",
				href: "https://fonts.gstatic.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Bowlby+One&family=Inter+Tight:ital,wght@0,500;0,700;0,800;0,900;1,700;1,800&family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&family=Poppins:wght@700;800;900&display=swap"
			},
			{
				rel: "manifest",
				href: "/manifest.json"
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			},
			{
				rel: "icon",
				href: "/icon-192.png",
				sizes: "192x192",
				type: "image/png"
			},
			{
				rel: "icon",
				href: "/icon-512.png",
				sizes: "512x512",
				type: "image/png"
			},
			{
				rel: "apple-touch-icon",
				href: "/icon-192.png",
				sizes: "180x180"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en-IN",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$1.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
var $$splitComponentImporter = () => import("./routes-CjUbjAFB.mjs");
var rootRouteChildren = { IndexRoute: createFileRoute("/")({
	head: () => ({
		meta: [
			{ title: SEO_META.title },
			{
				name: "description",
				content: SEO_META.description
			},
			{
				name: "keywords",
				content: SEO_META.keywords
			},
			{
				name: "robots",
				content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
			},
			{
				name: "googlebot",
				content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
			},
			{
				name: "bingbot",
				content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
			},
			{
				name: "language",
				content: "English"
			},
			{
				name: "revisit-after",
				content: "7 days"
			},
			{
				name: "distribution",
				content: "global"
			},
			{
				name: "rating",
				content: "general"
			},
			{
				name: "coverage",
				content: "Gujarat, India"
			},
			{
				name: "category",
				content: "Entertainment, Water Park, Family Adventure, Tourism"
			},
			{
				name: "classification",
				content: "Inflatable Water Adventure Park"
			},
			{
				name: "geo.region",
				content: "IN-GJ"
			},
			{
				name: "geo.placename",
				content: "Karan Nagar, Kadi–Kalol, Gujarat"
			},
			{
				name: "geo.position",
				content: `${PARK_LOCATION.latitude};${PARK_LOCATION.longitude}`
			},
			{
				name: "ICBM",
				content: `${PARK_LOCATION.latitude}, ${PARK_LOCATION.longitude}`
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:url",
				content: `${SITE_URL}/`
			},
			{
				property: "og:site_name",
				content: SITE_NAME
			},
			{
				property: "og:locale",
				content: "en_IN"
			},
			{
				property: "og:title",
				content: SEO_META.title
			},
			{
				property: "og:description",
				content: SEO_META.description
			},
			{
				property: "og:image",
				content: OG_IMAGE_URL
			},
			{
				property: "og:image:secure_url",
				content: OG_IMAGE_URL
			},
			{
				property: "og:image:type",
				content: "image/png"
			},
			{
				property: "og:image:width",
				content: "1200"
			},
			{
				property: "og:image:height",
				content: "630"
			},
			{
				property: "og:image:alt",
				content: SEO_META.ogImageAlt
			},
			{
				property: "place:location:latitude",
				content: String(PARK_LOCATION.latitude)
			},
			{
				property: "place:location:longitude",
				content: String(PARK_LOCATION.longitude)
			},
			{
				property: "business:contact_data:street_address",
				content: PARK_LOCATION.streetAddress
			},
			{
				property: "business:contact_data:locality",
				content: PARK_LOCATION.locality
			},
			{
				property: "business:contact_data:region",
				content: PARK_LOCATION.region
			},
			{
				property: "business:contact_data:postal_code",
				content: PARK_LOCATION.postalCode
			},
			{
				property: "business:contact_data:country_name",
				content: "India"
			},
			{
				property: "business:contact_data:email",
				content: PARK_LOCATION.email
			},
			{
				property: "business:contact_data:phone_number",
				content: PARK_LOCATION.telephone
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:site",
				content: SEO_META.twitterHandle
			},
			{
				name: "twitter:creator",
				content: SEO_META.twitterHandle
			},
			{
				name: "twitter:title",
				content: SEO_META.title
			},
			{
				name: "twitter:description",
				content: SEO_META.description
			},
			{
				name: "twitter:image",
				content: OG_IMAGE_URL
			},
			{
				name: "twitter:image:alt",
				content: SEO_META.ogImageAlt
			}
		],
		links: [
			{
				rel: "canonical",
				href: `${SITE_URL}/`
			},
			{
				rel: "alternate",
				hrefLang: "en-in",
				href: `${SITE_URL}/`
			},
			{
				rel: "alternate",
				hrefLang: "x-default",
				href: `${SITE_URL}/`
			},
			{
				rel: "image_src",
				href: OG_IMAGE_URL
			}
		],
		headScripts: [{
			type: "application/ld+json",
			children: JSON.stringify(SEO_JSON_LD)
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter, "component")
}).update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$1
}) };
var routeTree = Route$1._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
