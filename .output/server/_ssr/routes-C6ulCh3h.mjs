import { i as __toESM } from "../_runtime.mjs";
import { n as init_performance, r as performance_default } from "../_libs/@maptiler/sdk+[...].mjs";
import { n as PARK_LOCATION } from "./seo-DmkbKs2w.mjs";
import { a as AnimationMixer, c as LoopRepeat, d as SRGBColorSpace, f as Vector3, g as require_react, h as require_jsx_runtime, i as useThree, l as MathUtils, n as Canvas, o as Box3, p as VectorKeyframeTrack, r as useFrame, s as CatmullRomCurve3, t as useGLTF, u as PerspectiveCamera } from "../_libs/@react-three/drei+[...].mjs";
import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-CIagJNEG.mjs";
import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { i as MotionConfig, n as useScroll, r as motion, t as useTransform } from "../_libs/framer-motion+[...].mjs";
import { n as useLenis, t as ReactLenis } from "../_libs/lenis.mjs";
import { a as Lightbulb, i as Plane, n as Search, o as HardHat, r as Rocket, s as Check, t as Sparkles } from "../_libs/lucide-react.mjs";
import { n as gsapWithCSS, t as ScrollTrigger } from "../_libs/gsap.mjs";
import { t as clone } from "../_libs/three.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-C6ulCh3h.js
init_performance();
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var aquatown_logo_default = "/assets/aquatown_logo-D1ngla0A.png";
/** Shared monospace pill badge with pulsing aqua indicator for section eyebrows. */
function SectionBadge({ children, surface = "dark", className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: `inline-flex w-fit items-center gap-2 rounded-full border border-[#66e3ff]/40 px-4 py-1.5 font-mono text-xs font-bold tracking-[0.25em] text-[#99f0ff] uppercase shadow-md backdrop-blur-md ${surface === "light" ? "bg-ocean-950/90" : "bg-ocean-950/45"} ${className}`.trim(),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 animate-pulse rounded-full bg-[#66e3ff]" }), children]
	});
}
var LAUNCH = (/* @__PURE__ */ new Date("2027-03-15T10:00:00+05:30")).getTime();
function useCountdown() {
	const [now, setNow] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setNow(Date.now());
		const id = window.setInterval(() => setNow(Date.now()), 1e3);
		return () => window.clearInterval(id);
	}, []);
	const diff = now === null ? 0 : Math.max(0, LAUNCH - now);
	const pad = (n) => String(n).padStart(2, "0");
	return {
		ready: now !== null,
		days: pad(Math.floor(diff / 864e5)),
		hours: pad(Math.floor(diff / 36e5) % 24),
		minutes: pad(Math.floor(diff / 6e4) % 60),
		seconds: pad(Math.floor(diff / 1e3) % 60)
	};
}
/**
* 0 -> 1 progress of an element passing through the viewport
*/
function useSectionProgress() {
	const ref = (0, import_react.useRef)(null);
	const [p, setP] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		let rafId = 0;
		const update = () => {
			rafId = 0;
			const el = ref.current;
			if (!el) return;
			const r = el.getBoundingClientRect();
			const total = r.height + window.innerHeight;
			setP(Math.min(1, Math.max(0, (window.innerHeight - r.top) / total)));
		};
		const schedule = () => {
			if (!rafId) rafId = window.requestAnimationFrame(update);
		};
		update();
		window.addEventListener("scroll", schedule, { passive: true });
		window.addEventListener("resize", schedule);
		return () => {
			if (rafId) window.cancelAnimationFrame(rafId);
			window.removeEventListener("scroll", schedule);
			window.removeEventListener("resize", schedule);
		};
	}, []);
	return [ref, p];
}
var clamp = (v) => Math.min(1, Math.max(0, v));
var range = (p, a, b) => clamp((p - a) / (b - a));
var WAVE_PATH = "M 0 10 Q 55 0 110 10 T 220 10 T 330 10 T 440 10 T 550 10 T 660 10 T 770 10 T 880 10 T 990 10 T 1100 10 T 1210 10 T 1320 10 T 1430 10 T 1540 10 T 1650 10 T 1760 10 V 340 H 0 Z";
function Chapter03Countdown() {
	const [ref, p] = useSectionProgress();
	const c = useCountdown();
	const fill = range(p, .25, .6) * 100;
	const clipId = `countdown-glyphs-${(0, import_react.useId)().replace(/:/g, "")}`;
	const textRef = (0, import_react.useRef)(null);
	const [bbox, setBbox] = (0, import_react.useState)({
		y: 18,
		height: 206
	});
	(0, import_react.useEffect)(() => {
		let active = true;
		const measure = () => {
			if (!active || !textRef.current) return;
			try {
				const b = textRef.current.getBBox();
				if (b.height > 0) setBbox({
					y: b.y,
					height: b.height
				});
			} catch {}
		};
		measure();
		if (typeof document !== "undefined" && "fonts" in document) document.fonts.ready.then(measure);
		return () => {
			active = false;
		};
	}, []);
	const waterY = bbox.y - 12 + (bbox.height + 22) * (1 - fill / 100);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "countdown",
		ref,
		className: "relative h-[200vh] border-t border-aqua-300/25 bg-gradient-to-b from-[#0082ba] via-[#026492] to-[#04476b] text-white",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(102,217,255,0.22),transparent_60%)]"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionBadge, {
					className: "relative mb-6",
					children: "The Wait Is Over"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative w-[88vw] max-w-[920px] select-none",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						viewBox: "0 0 880 250",
						className: "block h-auto w-full overflow-visible",
						role: "img",
						"aria-label": "15.03 launch date countdown",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("clipPath", {
								id: clipId,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
									x: "440",
									y: "222",
									textAnchor: "middle",
									fontSize: "285",
									className: "font-tight font-black tracking-tighter",
									children: "15.03"
								})
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								ref: textRef,
								x: "440",
								y: "222",
								textAnchor: "middle",
								fontSize: "285",
								className: "font-tight font-black tracking-tighter",
								fill: "rgba(255, 255, 255, 0.08)",
								stroke: "rgba(165, 243, 252, 0.55)",
								strokeWidth: "2.5",
								children: "15.03"
							}),
							fill > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
								clipPath: `url(#${clipId})`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
									style: { transform: `translateY(${waterY - 10}px)` },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
										className: "anim-wave-glyphs",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: WAVE_PATH,
											fill: "#66e3ff"
										})
									})
								})
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 grid grid-cols-4 gap-2.5 sm:gap-3 md:gap-6",
					style: { opacity: range(p, .45, .6) },
					children: [
						["DAYS", c.days],
						["HRS", c.hours],
						["MIN", c.minutes],
						["SEC", c.seconds]
					].map(([l, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-16 rounded-2xl border border-white/25 bg-ocean-950/35 px-2.5 py-4 text-center shadow-lg backdrop-blur-md sm:min-w-20 sm:px-4 sm:py-5 md:min-w-36",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-tight flex items-center justify-center text-3xl font-black text-white tabular-nums md:text-6xl",
							style: { perspective: "400px" },
							children: c.ready ? v.split("").map((digit, charIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "anim-flip inline-block",
								children: digit
							}, `${charIdx}-${digit}`)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "--" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 font-mono text-[10px] tracking-[0.3em] text-[#99f0ff]",
							children: l
						})]
					}, l))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "relative mt-8 font-mono text-xs tracking-[0.3em] text-white/75",
					children: "GRAND LAUNCH · 15 MARCH 2027"
				})
			]
		})
	});
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var submitContactToSheet = createServerFn({ method: "POST" }).validator((input) => {
	if (!input || typeof input !== "object") return {
		name: "",
		phone: ""
	};
	const data = input;
	return {
		name: typeof data["name"] === "string" ? data["name"] : "",
		phone: typeof data["phone"] === "string" ? data["phone"] : "",
		...typeof data["email"] === "string" ? { email: data["email"] } : {},
		...typeof data["message"] === "string" ? { message: data["message"] } : {},
		...typeof data["website"] === "string" ? { website: data["website"] } : {}
	};
}).handler(createSsrRpc("49dbd74a079df791920e00c639f1cb73f93f2f2e353026e16981798937404e12"));
function ContactModal({ open, onClose }) {
	const [formData, setFormData] = (0, import_react.useState)({
		name: "",
		phone: "",
		email: "",
		message: "",
		website: ""
	});
	const [status, setStatus] = (0, import_react.useState)("idle");
	const [errorMessage, setErrorMessage] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const handleKeyDown = (e) => {
			if (e.key === "Escape" && open) onClose();
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [open, onClose]);
	(0, import_react.useEffect)(() => {
		if (open) document.body.style.overflow = "hidden";
		else document.body.style.overflow = "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [open]);
	if (!open) return null;
	const handleSubmit = async (e) => {
		e.preventDefault();
		if (status === "submitting") return;
		setStatus("submitting");
		setErrorMessage("");
		try {
			const result = await submitContactToSheet({ data: formData });
			if (!result.ok) {
				setStatus("error");
				setErrorMessage(result.message);
				return;
			}
			setStatus("success");
			setFormData({
				name: "",
				phone: "",
				email: "",
				message: "",
				website: ""
			});
		} catch (error) {
			console.error("Contact submission error:", error);
			setStatus("error");
			setErrorMessage("We couldn't send your message right now. Please try again.");
		}
	};
	const handleClose = () => {
		setStatus("idle");
		setErrorMessage("");
		onClose();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 select-none sm:p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 bg-deep/80 backdrop-blur-md transition-opacity",
			onClick: handleClose,
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "anim-fade-up relative w-full max-w-lg rounded-3xl border border-foam/20 bg-navy p-6 text-foam shadow-2xl backdrop-blur-xl sm:p-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: handleClose,
				className: "absolute top-5 right-5 cursor-pointer rounded-full p-2 text-foam/60 transition-colors hover:bg-foam/10 hover:text-foam",
				"aria-label": "Close modal",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
					className: "size-5",
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						strokeLinecap: "round",
						strokeLinejoin: "round",
						d: "M6 18L18 6M6 6l12 12"
					})
				})
			}), status === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "py-8 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-aqua/20 text-3xl",
						children: "💧"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-tight text-3xl font-bold text-foam",
						children: "You're on the list!"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-foam/70",
						children: "Thank you for signing up. We'll notify you with exclusive preview access for Aquatown."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleClose,
						className: "mt-8 cursor-pointer rounded-full bg-gradient-to-r from-aqua-500 to-ocean-600 px-8 py-3 font-mono text-xs font-bold tracking-widest text-white transition-transform hover:scale-105",
						children: "CLOSE"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-[10px] tracking-[0.3em] text-aqua",
					children: "AQUATOWN · VIP PREVIEW"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "font-tight mt-2 text-3xl font-black tracking-tight text-foam",
					children: ["Be the first in", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-aqua",
						children: "."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-foam/70",
					children: "Receive private launch updates and exclusive opening day access."
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "mt-6 space-y-4 text-left",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hidden",
						"aria-hidden": "true",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "contact-website",
							children: "Website"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "contact-website",
							name: "website",
							type: "text",
							tabIndex: -1,
							autoComplete: "off",
							value: formData.website,
							onChange: (e) => setFormData({
								...formData,
								website: e.target.value
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-foam/60 uppercase",
						children: "Name *"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						required: true,
						placeholder: "Enter your name",
						value: formData.name,
						onChange: (e) => setFormData({
							...formData,
							name: e.target.value
						}),
						className: "w-full rounded-xl border border-foam/20 bg-foam/5 px-4 py-3 text-sm text-foam transition-colors placeholder:text-foam/30 focus:border-aqua focus:ring-1 focus:ring-aqua focus:outline-none"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-foam/60 uppercase",
							children: "Phone *"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "tel",
							required: true,
							placeholder: "+91",
							value: formData.phone,
							onChange: (e) => setFormData({
								...formData,
								phone: e.target.value
							}),
							className: "w-full rounded-xl border border-foam/20 bg-foam/5 px-4 py-3 text-sm text-foam transition-colors placeholder:text-foam/30 focus:border-aqua focus:ring-1 focus:ring-aqua focus:outline-none"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-foam/60 uppercase",
							children: "Email"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "email",
							placeholder: "you@email.com",
							value: formData.email,
							onChange: (e) => setFormData({
								...formData,
								email: e.target.value
							}),
							className: "w-full rounded-xl border border-foam/20 bg-foam/5 px-4 py-3 text-sm text-foam transition-colors placeholder:text-foam/30 focus:border-aqua focus:ring-1 focus:ring-aqua focus:outline-none"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-foam/60 uppercase",
						children: "Message (Optional)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						rows: 2,
						placeholder: "Any questions or group booking interest?",
						value: formData.message,
						onChange: (e) => setFormData({
							...formData,
							message: e.target.value
						}),
						className: "w-full resize-none rounded-xl border border-foam/20 bg-foam/5 px-4 py-3 text-sm text-foam transition-colors placeholder:text-foam/30 focus:border-aqua focus:ring-1 focus:ring-aqua focus:outline-none"
					})] }),
					status === "error" && errorMessage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-200",
						children: errorMessage
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						disabled: status === "submitting",
						className: "font-tight w-full cursor-pointer rounded-xl bg-gradient-to-r from-aqua-500 to-ocean-600 py-3.5 text-base font-bold text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:opacity-95 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60",
						children: status === "submitting" ? "SAVING..." : "NOTIFY ME 💧"
					})
				]
			})] })]
		})]
	});
}
var milestones = [
	{
		step: "01",
		year: "2023",
		title: "The Vision Begins",
		description: "A bold dream was born — to create an unforgettable water adventure experience unlike anything India had ever seen.",
		icon: Lightbulb,
		nodeGradient: "from-amber-400 to-orange-500",
		nodeShadow: "shadow-amber-400/40",
		status: "completed",
		statusLabel: "Completed"
	},
	{
		step: "02",
		year: "2024",
		title: "Inspiration from Dubai",
		description: "A visit to Dubai introduced us to world-class inflatable water attractions and immersive entertainment.",
		icon: Plane,
		nodeGradient: "from-aqua-400 to-ocean-600",
		nodeShadow: "shadow-aqua-400/40",
		status: "completed",
		statusLabel: "Completed"
	},
	{
		step: "03",
		year: "2025",
		title: "Research & Planning",
		description: "A year dedicated to extensive research, market analysis, location selection, global partnerships, and designing the perfect experience.",
		icon: Search,
		nodeGradient: "from-emerald-400 to-green-600",
		nodeShadow: "shadow-emerald-400/40",
		status: "completed",
		statusLabel: "Completed"
	},
	{
		step: "04",
		year: "2026",
		title: "Start to Build Up",
		description: "The dream turned into action! We began building India's BIGGEST inflatable water park with unmatched attractions.",
		icon: HardHat,
		nodeGradient: "from-coral-400 to-rose-600",
		nodeShadow: "shadow-coral-500/45",
		status: "current",
		statusLabel: "Now Building"
	},
	{
		step: "05",
		year: "2027",
		title: "Something BIG is Coming!",
		description: "Get ready for the next level of adventure. A whole new experience is on the horizon! Stay tuned!",
		icon: Rocket,
		nodeGradient: "from-violet-400 via-purple-500 to-fuchsia-600",
		nodeShadow: "shadow-purple-500/45",
		status: "upcoming",
		statusLabel: "Stay Tuned"
	}
];
function JourneyTimeline() {
	const containerRef = (0, import_react.useRef)(null);
	const { scrollYProgress } = useScroll({
		target: containerRef,
		offset: ["start 80%", "end 60%"]
	});
	const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		ref: containerRef,
		id: "journey",
		"aria-labelledby": "timeline-heading",
		className: "relative overflow-hidden bg-gradient-to-b from-ocean-950 via-ocean-900 to-ocean-950 py-20 sm:py-24 lg:py-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"aria-hidden": "true",
			className: "pointer-events-none absolute inset-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-24 -left-48 h-[520px] w-[520px] rounded-full bg-aqua-500/10 blur-3xl" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -right-48 bottom-24 h-[520px] w-[520px] rounded-full bg-ocean-400/12 blur-3xl" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1/2 left-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-aqua-400/8 blur-3xl" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 opacity-[0.03]",
					style: {
						backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
						backgroundSize: "32px 32px"
					}
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: {
					opacity: 0,
					y: 30
				},
				whileInView: {
					opacity: 1,
					y: 0
				},
				viewport: { once: true },
				transition: { duration: .7 },
				className: "mb-14 text-center sm:mb-18 lg:mb-24",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionBadge, {
						className: "mb-4",
						children: "Our Story"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						id: "timeline-heading",
						className: "mb-4 font-display text-4xl tracking-tight text-white sm:text-5xl md:text-6xl",
						children: [
							"Our",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "bg-gradient-to-r from-aqua-300 via-aqua-100 to-sun bg-clip-text text-transparent",
								children: "Journey"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto max-w-xl text-base leading-relaxed font-medium text-white/65 sm:text-lg",
						children: "From a bold vision to India's biggest inflatable water adventure — follow the Aquatown story."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto max-w-5xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "absolute top-2 bottom-2 left-5 w-px bg-gradient-to-b from-white/5 via-white/15 to-white/5 sm:left-6 md:left-1/2 md:-translate-x-1/2"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						style: { height: lineHeight },
						"aria-hidden": "true",
						className: "absolute top-2 left-5 max-h-[75%] w-0.5 origin-top rounded-full bg-gradient-to-b from-aqua-300 via-aqua-400 to-ocean-400 shadow-[0_0_12px_rgba(56,189,248,0.45)] sm:left-6 md:left-1/2 md:-translate-x-1/2"
					}),
					milestones.map((milestone, index) => {
						const Icon = milestone.icon;
						const isLeft = index % 2 === 0;
						const isCurrent = milestone.status === "current";
						const isUpcoming = milestone.status === "upcoming";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							initial: {
								opacity: 0,
								y: 50
							},
							whileInView: {
								opacity: 1,
								y: 0
							},
							viewport: {
								once: true,
								margin: "-80px"
							},
							transition: {
								duration: .6,
								delay: .1
							},
							className: "relative mb-10 last:mb-0 sm:mb-12 lg:mb-16",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									"aria-hidden": "true",
									className: `hidden md:block absolute top-1/2 z-10 h-px w-10 -translate-y-1/2 ${isLeft ? "right-1/2 mr-7 bg-gradient-to-l" : "left-1/2 ml-7 bg-gradient-to-r"} ${isCurrent ? "from-aqua-400/70 to-aqua-400/10" : isUpcoming ? "from-aqua-300/60 to-aqua-300/10" : "from-aqua-400/50 to-aqua-400/10"}`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									"aria-hidden": "true",
									className: "absolute top-6 left-5 z-20 -translate-x-1/2 sm:left-6 md:top-1/2 md:left-1/2 md:-translate-y-1/2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `relative flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-ocean-950 bg-gradient-to-br shadow-lg sm:h-12 sm:w-12 md:h-14 md:w-14 ${milestone.nodeGradient} ${milestone.nodeShadow} ${isCurrent ? "ring-4 ring-coral-400/45 ring-offset-2 ring-offset-ocean-950" : isUpcoming ? "ring-4 ring-purple-400/35 ring-offset-2 ring-offset-ocean-950" : ""}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
											size: 20,
											className: "text-white md:h-[22px] md:w-[22px]"
										}), isCurrent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -top-0.5 -right-0.5 h-3.5 w-3.5 animate-ping rounded-full bg-coral-400" })]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `ml-13 sm:ml-16 md:ml-0 md:w-[calc(50%-4.25rem)] ${isLeft ? "md:mr-auto" : "md:ml-auto"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: `group relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7 ${isCurrent ? "border-aqua-400/45 bg-gradient-to-br from-ocean-800/90 via-ocean-900/95 to-ocean-950/95 shadow-2xl shadow-aqua-500/15 backdrop-blur-xl hover:border-aqua-400/70" : isUpcoming ? "border-aqua-300/35 bg-gradient-to-br from-ocean-800/75 via-ocean-900/90 to-ocean-950/90 shadow-xl shadow-aqua-500/15 backdrop-blur-xl hover:border-aqua-300/60" : "border-white/10 bg-ocean-800/55 shadow-lg shadow-black/20 backdrop-blur-md hover:border-aqua-400/35 hover:bg-ocean-800/75 hover:shadow-aqua-500/10"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												"aria-hidden": "true",
												className: `pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent ${isCurrent ? "via-aqua-300/70" : isUpcoming ? "via-aqua-200/60" : "via-aqua-300/40"}`
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												"aria-hidden": "true",
												className: `pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full blur-2xl transition-opacity duration-300 group-hover:opacity-100 ${isCurrent ? "bg-aqua-400/20 opacity-80" : isUpcoming ? "bg-ocean-400/25 opacity-80" : "bg-aqua-400/10 opacity-0"}`
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												className: `pointer-events-none absolute right-4 bottom-2 font-display text-5xl leading-none tracking-tight select-none sm:text-6xl ${isCurrent ? "text-aqua-300/[0.08]" : isUpcoming ? "text-aqua-200/[0.08]" : "text-white/[0.04]"}`,
												children: milestone.year
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative mb-4 flex flex-wrap items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: `inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-xs font-bold tracking-[0.2em] uppercase ${isCurrent ? "border border-aqua-400/40 bg-aqua-500/20 text-aqua-100" : isUpcoming ? "border border-aqua-300/40 bg-ocean-500/25 text-aqua-100" : "border border-aqua-400/25 bg-aqua-500/15 text-aqua-300"}`,
													children: [isCurrent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 animate-pulse rounded-full bg-aqua-400" }) : isUpcoming ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3 text-aqua-300" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3 text-aqua-300" }), milestone.year]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `font-mono text-[11px] font-semibold tracking-[0.2em] uppercase ${isCurrent ? "text-aqua-300" : isUpcoming ? "text-aqua-200" : "text-white/45"}`,
													children: milestone.statusLabel
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: `relative mb-2.5 font-poppins text-xl leading-snug font-extrabold tracking-tight md:text-2xl ${isUpcoming ? "bg-gradient-to-r from-white via-aqua-100 to-aqua-300 bg-clip-text text-transparent" : "text-white"}`,
												children: milestone.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: `relative text-sm leading-relaxed font-medium sm:text-[15px] ${isCurrent || isUpcoming ? "text-white/80" : "text-white/70"}`,
												children: milestone.description
											})
										]
									})
								})
							]
						}, milestone.year);
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "absolute -bottom-1 left-5 z-20 -translate-x-1/2 sm:left-6 md:left-1/2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3.5 w-3.5 rounded-full border-[3px] border-ocean-950 bg-gradient-to-br from-aqua-300 to-ocean-500 shadow-lg shadow-aqua-400/40" })
					})
				]
			})]
		})]
	});
}
var aqua_town_canal_layout_png_asset_default = {
	version: 1,
	asset_id: "d1607b47-47c4-476b-970e-b85c8e10d0ef",
	project_id: "c2bfc273-0f33-48c6-bf02-f561bb15edb9",
	url: "/__l5e/assets-v1/d1607b47-47c4-476b-970e-b85c8e10d0ef/aqua_town_canal_layout.png",
	r2_key: "a/v1/c2bfc273-0f33-48c6-bf02-f561bb15edb9/d1607b47-47c4-476b-970e-b85c8e10d0ef/aqua_town_canal_layout.png",
	original_filename: "aqua_town_canal_layout.png",
	size: 2879226,
	content_type: "image/png",
	created_at: "2026-12-07T14:54:56Z"
};
var aqua_town_park_overlay_default = "/assets/aqua_town_park_overlay-CKE7hlR7.png";
var TURN_HYSTERESIS = .004;
function journeyScrollDirection(anchorWalk, nextWalk, currentDir = 1) {
	if (nextWalk <= 0) return {
		direction: 1,
		anchorWalk: 0
	};
	if (currentDir === 1) {
		if (nextWalk >= anchorWalk) return {
			direction: 1,
			anchorWalk: nextWalk
		};
		if (nextWalk <= anchorWalk - TURN_HYSTERESIS) return {
			direction: -1,
			anchorWalk: nextWalk
		};
		return {
			direction: 1,
			anchorWalk
		};
	}
	if (nextWalk <= anchorWalk) return {
		direction: -1,
		anchorWalk: nextWalk
	};
	if (nextWalk >= anchorWalk + TURN_HYSTERESIS) return {
		direction: 1,
		anchorWalk: nextWalk
	};
	return {
		direction: -1,
		anchorWalk
	};
}
function journeyZoom(progress) {
	const approach = Math.min(1, Math.max(0, (progress - .68) / .28));
	const eased = approach * approach * (3 - 2 * approach);
	return 1 + progress * .15 + eased * 1.4;
}
function journeyFocus(progress, point) {
	const approach = Math.min(1, Math.max(0, (progress - .68) / .28));
	const blend = approach * approach * (3 - 2 * approach);
	return {
		x: point.x + (680 - point.x) * blend,
		y: point.y + (665 - point.y) * blend
	};
}
function journeyWalkerScale(cameraHeight, viewportHeight, walk) {
	return Math.min(.65 + walk * .08, 70 * cameraHeight / (100 * viewportHeight));
}
var JOURNEY_START = [72.385062, 23.260869];
var JOURNEY_DESTINATION = [72.373174, 23.25781];
var JOURNEY_PARK_CENTER = [72.373776, 23.2575];
var JOURNEY_PARK_BOUNDS = [
	[72.372703, 23.258568],
	[72.37485, 23.258568],
	[72.37485, 23.256183],
	[72.372703, 23.256183]
];
var JOURNEY_GEO_ROUTE = [
	JOURNEY_START,
	[72.38491, 23.260877],
	[72.384564, 23.260945],
	[72.384069, 23.261036],
	[72.38345, 23.261082],
	[72.382831, 23.261082],
	[72.382213, 23.261059],
	[72.381594, 23.261002],
	[72.380975, 23.260877],
	[72.380357, 23.260707],
	[72.379738, 23.260502],
	[72.37905, 23.26018],
	[72.378426, 23.259752],
	[72.377932, 23.259672],
	[72.377635, 23.259672],
	[72.377263, 23.259604],
	[72.376768, 23.259422],
	[72.37615, 23.259206],
	[72.375531, 23.258979],
	[72.374912, 23.258751],
	[72.374294, 23.258535],
	[72.373725, 23.258319],
	[72.373408, 23.258161],
	[72.373078, 23.25808],
	[72.373121, 23.257948],
	JOURNEY_DESTINATION
];
var METERS_PER_LAT_DEG = 111320;
var METERS_PER_LNG_DEG = METERS_PER_LAT_DEG * Math.cos(23.26 * Math.PI / 180);
function segmentMeters(a, b) {
	const dx = (b[0] - a[0]) * METERS_PER_LNG_DEG;
	const dy = (b[1] - a[1]) * METERS_PER_LAT_DEG;
	return Math.hypot(dx, dy);
}
var CUMULATIVE_METERS = (() => {
	const acc = [0];
	for (let i = 1; i < JOURNEY_GEO_ROUTE.length; i++) {
		const prev = JOURNEY_GEO_ROUTE[i - 1];
		const curr = JOURNEY_GEO_ROUTE[i];
		acc.push(acc[i - 1] + segmentMeters(prev, curr));
	}
	return acc;
})();
var JOURNEY_TOTAL_METERS = CUMULATIVE_METERS[CUMULATIVE_METERS.length - 1] ?? 0;
function journeyGeoPoint(walk) {
	const targetMeters = Math.min(1, Math.max(0, walk)) * JOURNEY_TOTAL_METERS;
	const coordinates = [JOURNEY_GEO_ROUTE[0]];
	for (let i = 1; i < JOURNEY_GEO_ROUTE.length; i++) {
		const d0 = CUMULATIVE_METERS[i - 1];
		const d1 = CUMULATIVE_METERS[i];
		const p0 = JOURNEY_GEO_ROUTE[i - 1];
		const p1 = JOURNEY_GEO_ROUTE[i];
		if (targetMeters <= d1 || i === JOURNEY_GEO_ROUTE.length - 1) {
			const span = Math.max(1e-9, d1 - d0);
			const t = Math.min(1, Math.max(0, (targetMeters - d0) / span));
			const lng = p0[0] + (p1[0] - p0[0]) * t;
			const lat = p0[1] + (p1[1] - p0[1]) * t;
			if (t > 0) coordinates.push([lng, lat]);
			return {
				lng,
				lat,
				direction: p1[0] - p0[0] < 0 ? -1 : 1,
				traveledMeters: targetMeters,
				totalMeters: JOURNEY_TOTAL_METERS,
				coordinates
			};
		}
		coordinates.push(p1);
	}
	return {
		lng: JOURNEY_START[0],
		lat: JOURNEY_START[1],
		direction: -1,
		traveledMeters: 0,
		totalMeters: JOURNEY_TOTAL_METERS,
		coordinates
	};
}
function journeyGeoTangent(walk) {
	const span = .012;
	const a = journeyGeoPoint(Math.max(0, walk - span));
	const b = journeyGeoPoint(Math.min(1, walk + span));
	const dx = (b.lng - a.lng) * METERS_PER_LNG_DEG;
	const dy = (b.lat - a.lat) * METERS_PER_LAT_DEG;
	const len = Math.hypot(dx, dy) || 1;
	return {
		tangentLng: dx / len,
		tangentLat: dy / len
	};
}
var JOURNEY_PATH_CURVE = new CatmullRomCurve3(JOURNEY_GEO_ROUTE.map(([lng, lat]) => new Vector3((lng - JOURNEY_START[0]) * METERS_PER_LNG_DEG, 0, (lat - JOURNEY_START[1]) * METERS_PER_LAT_DEG)), false, "catmullrom", .35);
function curvePointToLngLat(pt) {
	return [JOURNEY_START[0] + pt.x / METERS_PER_LNG_DEG, JOURNEY_START[1] + pt.z / METERS_PER_LAT_DEG];
}
Array.from({ length: 121 }, (_, i) => curvePointToLngLat(JOURNEY_PATH_CURVE.getPointAt(i / 120)));
function journeyMapZoom(progress, viewportWidth, reducedMotion = false) {
	const baseZoom = viewportWidth < 768 ? 14.35 : 15.15;
	if (reducedMotion) return baseZoom + 1.4;
	return baseZoom + Math.log2(journeyZoom(progress)) * 1.2;
}
function journeyParkOpacity(progress, reducedMotion = false) {
	if (reducedMotion) return 1;
	const t = Math.min(1, Math.max(0, (progress - .68) / .22));
	return t * t * (3 - 2 * t);
}
function journeyRevealOpacity(progress, reducedMotion = false) {
	if (reducedMotion) return 1;
	const t = Math.min(1, Math.max(0, (progress - .002) / .038));
	return t * t * (3 - 2 * t);
}
var GROUND_SCRATCH_PT = new Vector3();
var GROUND_SCRATCH_BEST = new Vector3();
var GROUND_SCRATCH_FORWARD = new Vector3();
var GROUND_SCRATCH_DEPTH = new Vector3();
/**
* Adjusts `group.position.y` deterministically from the current skeleton pose so the
* lowest planted shoe sole projects directly onto `targetFootPixelY` in the walker canvas.
*/
function groundWalkerToTargetFootY(group, camera, footBones, canvasSize, targetFootPixelY, soleOffsetMeters = .024) {
	if (footBones.length === 0 || canvasSize <= 0) return group.position.y;
	group.position.y = 0;
	group.updateMatrixWorld(true);
	camera.updateMatrixWorld();
	camera.getWorldDirection(GROUND_SCRATCH_FORWARD);
	let lowestNdcY = Infinity;
	for (const bone of footBones) {
		bone.getWorldPosition(GROUND_SCRATCH_PT);
		GROUND_SCRATCH_PT.y -= soleOffsetMeters;
		GROUND_SCRATCH_PT.project(camera);
		if (GROUND_SCRATCH_PT.y < lowestNdcY) {
			lowestNdcY = GROUND_SCRATCH_PT.y;
			bone.getWorldPosition(GROUND_SCRATCH_BEST);
			GROUND_SCRATCH_BEST.y -= soleOffsetMeters;
		}
	}
	if (!Number.isFinite(lowestNdcY)) return group.position.y;
	const targetNdcY = 1 - 2 * targetFootPixelY / canvasSize;
	const halfTan = Math.tan(MathUtils.degToRad(camera.fov * .5));
	const cosPitch = Math.max(.25, Math.sqrt(Math.max(0, 1 - GROUND_SCRATCH_FORWARD.y * GROUND_SCRATCH_FORWARD.y)));
	let deltaY = 0;
	for (let pass = 0; pass < 2; pass++) {
		GROUND_SCRATCH_PT.copy(GROUND_SCRATCH_BEST);
		GROUND_SCRATCH_PT.y += deltaY;
		const depth = GROUND_SCRATCH_DEPTH.subVectors(GROUND_SCRATCH_PT, camera.position).dot(GROUND_SCRATCH_FORWARD);
		const currentNdcY = GROUND_SCRATCH_PT.project(camera).y;
		deltaY += (targetNdcY - currentNdcY) * depth * halfTan / cosPitch;
	}
	group.position.y = deltaY;
	group.updateMatrixWorld(true);
	return deltaY;
}
function journeyMapFocus(progress, point) {
	const approach = Math.min(1, Math.max(0, (progress - .68) / .28));
	const blend = approach * approach * (3 - 2 * approach);
	return {
		lng: point.lng + (JOURNEY_PARK_CENTER[0] - point.lng) * blend,
		lat: point.lat + (JOURNEY_PARK_CENTER[1] - point.lat) * blend
	};
}
var WALKER_SOLE_PIXEL_Y = 107;
var FOOT_BONE_NAMES = [
	"LeftFoot",
	"LeftToeBase",
	"LeftToe_End",
	"RightFoot",
	"RightToeBase",
	"RightToe_End"
];
var MODEL_URL = "/models/walker.glb";
var WALK_URL = "/models/walk.glb";
var IDLE_URL = "/models/idle.glb";
var WALK_CYCLES = 3.5;
function stripHorizontalRootMotion(clip, name) {
	const cloned = clip.clone();
	cloned.name = name;
	for (const track of cloned.tracks) if (track.name.endsWith("Hips.position") && track instanceof VectorKeyframeTrack) {
		const values = track.values;
		for (let i = 0; i < values.length; i += 3) {
			values[i] = 0;
			values[i + 2] = 0;
		}
	}
	return cloned;
}
function HumanWalkerModel({ stateRef, onReady }) {
	const groupRef = (0, import_react.useRef)(null);
	const walkerGltf = useGLTF(MODEL_URL);
	const walkGltf = useGLTF(WALK_URL);
	const idleGltf = useGLTF(IDLE_URL);
	const clonedScene = (0, import_react.useMemo)(() => {
		const cloned = clone(walkerGltf.scene);
		cloned.updateMatrixWorld(true);
		const box = new Box3().setFromObject(cloned);
		const size = box.getSize(new Vector3());
		const center = box.getCenter(new Vector3());
		const scale = size.y > 0 ? 1.65 / size.y : 1;
		cloned.scale.setScalar(scale);
		cloned.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
		return cloned;
	}, [walkerGltf.scene]);
	const footBones = (0, import_react.useMemo)(() => FOOT_BONE_NAMES.map((name) => clonedScene.getObjectByName(name)).filter((node) => Boolean(node)), [clonedScene]);
	const { mixer, idleAction, walkAction, walkDuration } = (0, import_react.useMemo)(() => {
		const animMixer = new AnimationMixer(clonedScene);
		const idleSrc = idleGltf.animations[0];
		const walkSrc = walkGltf.animations[0];
		const idleClip = idleSrc ? stripHorizontalRootMotion(idleSrc, "Idle") : null;
		const walkClip = walkSrc ? stripHorizontalRootMotion(walkSrc, "Walk") : null;
		return {
			mixer: animMixer,
			idleAction: idleClip ? animMixer.clipAction(idleClip) : null,
			walkAction: walkClip ? animMixer.clipAction(walkClip) : null,
			walkDuration: walkClip?.duration || 1.916
		};
	}, [
		clonedScene,
		idleGltf.animations,
		walkGltf.animations
	]);
	const onReadyRef = (0, import_react.useRef)(onReady);
	onReadyRef.current = onReady;
	const camera = useThree((s) => s.camera);
	const canvasSize = useThree((s) => s.size);
	(0, import_react.useEffect)(() => {
		camera.lookAt(0, .82, 0);
	}, [
		camera,
		canvasSize.width,
		canvasSize.height
	]);
	const currentYawRef = (0, import_react.useRef)(stateRef.current.targetYaw);
	const walkWeightRef = (0, import_react.useRef)(stateRef.current.walk > .002 && stateRef.current.walk < .995 ? 1 : 0);
	const smoothWalkTimeRef = (0, import_react.useRef)(stateRef.current.stepProgress * WALK_CYCLES * walkDuration);
	(0, import_react.useEffect)(() => {
		if (idleAction) {
			idleAction.reset();
			idleAction.setLoop(LoopRepeat, Infinity);
			idleAction.enabled = true;
			idleAction.setEffectiveWeight(1 - walkWeightRef.current);
			idleAction.play();
		}
		if (walkAction) {
			walkAction.reset();
			walkAction.setLoop(LoopRepeat, Infinity);
			walkAction.enabled = true;
			walkAction.setEffectiveWeight(walkWeightRef.current);
			walkAction.play();
		}
		mixer.update(0);
		if (groupRef.current && camera instanceof PerspectiveCamera) groundWalkerToTargetFootY(groupRef.current, camera, footBones, 120, WALKER_SOLE_PIXEL_Y);
		onReadyRef.current();
		return () => {
			mixer.stopAllAction();
		};
	}, [
		mixer,
		idleAction,
		walkAction,
		camera,
		footBones
	]);
	useFrame((_, delta) => {
		const state = stateRef.current;
		const group = groupRef.current;
		if (!group) return;
		const clampedDelta = Math.min(delta, .05);
		if (state.reduceMotion) {
			currentYawRef.current = state.targetYaw;
			group.rotation.y = state.targetYaw;
			idleAction?.setEffectiveWeight(1);
			walkAction?.setEffectiveWeight(0);
			mixer.update(0);
			if (camera instanceof PerspectiveCamera) groundWalkerToTargetFootY(group, camera, footBones, 120, WALKER_SOLE_PIXEL_Y);
			return;
		}
		const yawDiff = state.targetYaw - currentYawRef.current;
		currentYawRef.current += yawDiff * Math.min(1, clampedDelta * 12);
		group.rotation.y = currentYawRef.current;
		const targetWeight = state.walk > .002 && state.walk < .995 ? 1 : 0;
		walkWeightRef.current += (targetWeight - walkWeightRef.current) * Math.min(1, clampedDelta * 14);
		const w = walkWeightRef.current;
		if (idleAction) {
			idleAction.setEffectiveWeight(1 - w);
			idleAction.time = 0;
		}
		if (walkAction) {
			walkAction.setEffectiveWeight(w);
			const targetWalkTime = state.stepProgress * WALK_CYCLES * walkDuration;
			smoothWalkTimeRef.current += (targetWalkTime - smoothWalkTimeRef.current) * Math.min(1, clampedDelta * 7);
			const t = smoothWalkTimeRef.current;
			walkAction.time = (t % walkDuration + walkDuration) % walkDuration;
		}
		mixer.update(0);
		if (camera instanceof PerspectiveCamera) groundWalkerToTargetFootY(group, camera, footBones, 120, WALKER_SOLE_PIXEL_Y);
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
		ref: groupRef,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("primitive", { object: clonedScene })
	});
}
function WalkerR3FCanvas({ stateRef }) {
	const [clientReady, setClientReady] = (0, import_react.useState)(false);
	const [modelReady, setModelReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setClientReady(true);
		useGLTF.preload(MODEL_URL);
		useGLTF.preload(WALK_URL);
		useGLTF.preload(IDLE_URL);
	}, []);
	if (!clientReady) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `h-full w-full transition-opacity duration-300 ${modelReady ? "opacity-100" : "opacity-0"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Canvas, {
			dpr: [1, 2],
			resize: { offsetSize: true },
			gl: {
				alpha: true,
				antialias: true,
				powerPreference: "high-performance",
				toneMapping: 4,
				toneMappingExposure: 1.15
			},
			camera: {
				position: [
					0,
					1.32,
					3.35
				],
				fov: 34,
				near: .1,
				far: 50
			},
			onCreated: ({ camera, gl }) => {
				camera.lookAt(0, .82, 0);
				gl.outputColorSpace = SRGBColorSpace;
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ambientLight", { intensity: 1.05 }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hemisphereLight", { args: [
					15137279,
					1454660,
					1.6
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
					position: [
						2.2,
						4.2,
						4
					],
					intensity: 2.3
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
					position: [
						-2.2,
						2.2,
						2.5
					],
					intensity: 1.1,
					color: "#e0f7ff"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
					fallback: null,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HumanWalkerModel, {
						stateRef,
						onReady: () => setModelReady(true)
					})
				})
			]
		})
	});
}
var VIEW_WIDTH = 1554;
var VIEW_HEIGHT = 768;
var JOURNEY_PATH = "M 1374 380 C 1325 367 1277 362 1230 368 C 1150 373 1060 402 976 434 L 958 441 L 949 454 Q 944 461 932 462 L 912 462 L 870 478 L 800 503 L 756 520 L 710 543 L 672 560";
var MAPTILER_KEY = {
	"BASE_URL": "/",
	"DEV": false,
	"MODE": "production",
	"PROD": true,
	"SSR": true,
	"TSS_DEV_SERVER": "false",
	"TSS_DEV_SSR_STYLES_BASEPATH": "/",
	"TSS_DEV_SSR_STYLES_ENABLED": "true",
	"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
	"TSS_INLINE_CSS_ENABLED": "false",
	"TSS_ROUTER_BASEPATH": "",
	"TSS_SERVER_FN_BASE": "/_serverFn/",
	"VITE_MAPTILER_API_KEY": "F9G2b6X2TRg0JdYEJwJk"
}["VITE_MAPTILER_API_KEY"]?.trim() ?? "";
function buildLineFeature(coordinates) {
	return {
		type: "Feature",
		properties: {},
		geometry: {
			type: "LineString",
			coordinates: coordinates.map(([lng, lat]) => [lng, lat])
		}
	};
}
function ScrollJourney() {
	const sectionRef = (0, import_react.useRef)(null);
	const mapContainerRef = (0, import_react.useRef)(null);
	const svgRef = (0, import_react.useRef)(null);
	const aerialImageRef = (0, import_react.useRef)(null);
	const staticPathsRef = (0, import_react.useRef)(null);
	const routeRef = (0, import_react.useRef)(null);
	const startMarkerRef = (0, import_react.useRef)(null);
	const destMarkerRef = (0, import_react.useRef)(null);
	const walker3dWrapRef = (0, import_react.useRef)(null);
	const walkerStateRef = (0, import_react.useRef)({
		walk: 0,
		stepProgress: 0,
		walkDistance: 0,
		targetYaw: -1.28,
		isMoving: false,
		reduceMotion: false,
		lastScrollAt: 0
	});
	const portraitBackdropRef = (0, import_react.useRef)(null);
	const introRef = (0, import_react.useRef)(null);
	const arrivalRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const section = sectionRef.current;
		const svg = svgRef.current;
		const walkerWrap = walker3dWrapRef.current;
		if (!section || !svg || !walkerWrap) return;
		gsapWithCSS.registerPlugin(ScrollTrigger);
		const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		let frame = 0;
		let disposed = false;
		let map = null;
		let mapReady = false;
		let usingFallback = !MAPTILER_KEY;
		let triggerProgress = null;
		const setFallbackVisibility = (visible) => {
			const display = visible ? "" : "none";
			if (aerialImageRef.current) aerialImageRef.current.style.display = display;
			if (staticPathsRef.current) staticPathsRef.current.style.display = display;
		};
		const route = routeRef.current;
		const staticLength = route ? route.getTotalLength() : 0;
		if (route) route.style.strokeDasharray = `${staticLength}`;
		const computeScrollState = () => {
			const distance = Math.max(1, section.offsetHeight - window.innerHeight);
			const fallbackProgress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / distance));
			const progress = reduceMotion ? 1 : triggerProgress ?? fallbackProgress;
			const walk = reduceMotion ? 1 : Math.min(1, Math.max(0, (progress - .08) / .78));
			const arrivalApproach = Math.min(1, Math.max(0, (progress - .68) / .28));
			return {
				progress,
				walk,
				arrivalBlend: arrivalApproach * arrivalApproach * (3 - 2 * arrivalApproach),
				landscape: window.innerWidth >= window.innerHeight
			};
		};
		let latestWalk = computeScrollState().walk;
		let stepProgress = latestWalk;
		let anchorWalk = latestWalk;
		let scrollDir = 1;
		let latestReveal = 0;
		let latestGeo = journeyGeoPoint(latestWalk);
		let latestTangent = journeyGeoTangent(latestWalk);
		const positionWalkerWrapper = (x, y, scale) => {
			const half = 120 / 2;
			walkerWrap.style.transform = `translate3d(${x - half * scale}px, ${y - 105 * scale}px, 0) scale(${scale})`;
			walkerWrap.style.opacity = "1";
		};
		const syncMapOverlay = () => {
			if (!map || usingFallback) return;
			const vw = mapContainerRef.current?.clientWidth || window.innerWidth;
			const vh = mapContainerRef.current?.clientHeight || window.innerHeight;
			svg.style.height = `${vh}px`;
			svg.setAttribute("viewBox", `0 0 ${vw} ${vh}`);
			svg.setAttribute("preserveAspectRatio", "none");
			if (startMarkerRef.current) {
				const p = map.project([JOURNEY_START[0], JOURNEY_START[1]]);
				startMarkerRef.current.setAttribute("transform", `translate(${p.x} ${p.y})`);
				startMarkerRef.current.style.opacity = `${latestReveal}`;
			}
			if (destMarkerRef.current) {
				const p = map.project([JOURNEY_DESTINATION[0], JOURNEY_DESTINATION[1]]);
				destMarkerRef.current.setAttribute("transform", `translate(${p.x} ${p.y})`);
				destMarkerRef.current.style.opacity = `${latestReveal}`;
			}
			const walkerPx = map.project([latestGeo.lng, latestGeo.lat]);
			const isMobile = window.innerWidth < 768;
			const screenScale = (isMobile ? .56 : .84) + latestWalk * (isMobile ? .06 : .08);
			positionWalkerWrapper(walkerPx.x, walkerPx.y, screenScale);
			walkerStateRef.current.targetYaw = Math.atan2(latestTangent.tangentLng * scrollDir, Math.max(.32, -latestTangent.tangentLat * scrollDir * .45));
		};
		const updateCopyOverlays = (progress, arrivalBlend, landscape) => {
			if (portraitBackdropRef.current) portraitBackdropRef.current.style.opacity = landscape ? "0" : `${arrivalBlend}`;
			if (introRef.current) {
				const introOpacity = Math.min(1, Math.max(0, 1 - progress * 4.5));
				introRef.current.style.opacity = `${introOpacity}`;
				introRef.current.style.transform = `translateY(${-progress * 50}px)`;
				introRef.current.style.pointerEvents = introOpacity < .1 ? "none" : "auto";
			}
			if (arrivalRef.current) {
				const arrivalOpacity = Math.min(1, Math.max(0, (progress - .8) / .13));
				arrivalRef.current.style.opacity = `${arrivalOpacity}`;
				arrivalRef.current.style.transform = `translateY(${(1 - arrivalOpacity) * 24}px)`;
			}
		};
		const updateFallbackSvg = (progress, walk, arrivalBlend, landscape) => {
			if (!route) return;
			const point = route.getPointAtLength(staticLength * walk);
			const ahead = route.getPointAtLength(Math.min(staticLength, staticLength * walk + 2));
			const behind = route.getPointAtLength(Math.max(0, staticLength * walk - 2));
			const direction = ahead.x - behind.x < 0 ? -1 : 1;
			const imageHeight = window.innerHeight * (landscape ? 1 : 1 - arrivalBlend * .32);
			svg.style.height = `${imageHeight}px`;
			svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
			const aspect = window.innerWidth / imageHeight;
			const cameraHeight = (window.innerWidth < 768 ? 680 : VIEW_HEIGHT) / (reduceMotion ? 1.15 : journeyZoom(progress));
			const cameraWidth = Math.min(VIEW_WIDTH, cameraHeight * aspect);
			const height = cameraWidth / aspect;
			const focus = journeyFocus(progress, point);
			const horizontalAnchor = .55 + (landscape ? .21 * arrivalBlend : 0);
			const left = Math.max(0, Math.min(VIEW_WIDTH - cameraWidth, focus.x - cameraWidth * horizontalAnchor));
			const top = Math.max(0, Math.min(VIEW_HEIGHT - height, focus.y - height * .55));
			svg.setAttribute("viewBox", `${left} ${top} ${cameraWidth} ${height}`);
			route.style.strokeDashoffset = `${staticLength * (1 - walk)}`;
			if (staticPathsRef.current) staticPathsRef.current.style.opacity = `${latestReveal}`;
			if (startMarkerRef.current) {
				startMarkerRef.current.setAttribute("transform", "translate(1374 380)");
				startMarkerRef.current.style.opacity = `${latestReveal}`;
			}
			if (destMarkerRef.current) {
				destMarkerRef.current.setAttribute("transform", "translate(672 560)");
				destMarkerRef.current.style.opacity = `${latestReveal}`;
			}
			const scaleToScreen = window.innerWidth / cameraWidth;
			const walkerX = (point.x - left) * scaleToScreen;
			const walkerY = (point.y - top) * scaleToScreen;
			const isMobile = window.innerWidth < 768;
			const walkerScreenScale = Math.min(isMobile ? .64 : .96, Math.max(isMobile ? .56 : .68, journeyWalkerScale(height, imageHeight, walk) * scaleToScreen * 1.3));
			positionWalkerWrapper(walkerX, walkerY, walkerScreenScale);
			walkerStateRef.current.targetYaw = Math.atan2(direction * scrollDir, .55);
		};
		const update = () => {
			frame = 0;
			const { progress, walk, arrivalBlend, landscape } = computeScrollState();
			const deltaWalk = walk - latestWalk;
			const moved = Math.abs(deltaWalk) > 1e-5;
			const nextTurn = journeyScrollDirection(anchorWalk, walk, scrollDir);
			scrollDir = nextTurn.direction;
			anchorWalk = nextTurn.anchorWalk;
			latestWalk = walk;
			stepProgress += deltaWalk * scrollDir;
			latestReveal = journeyRevealOpacity(progress, reduceMotion);
			latestGeo = journeyGeoPoint(walk);
			latestTangent = journeyGeoTangent(walk);
			walkerStateRef.current.walk = walk;
			walkerStateRef.current.stepProgress = stepProgress;
			walkerStateRef.current.walkDistance = walk * (usingFallback || !map ? staticLength : latestGeo.totalMeters);
			walkerStateRef.current.reduceMotion = reduceMotion;
			walkerStateRef.current.isMoving = moved;
			if (moved) walkerStateRef.current.lastScrollAt = performance_default.now();
			updateCopyOverlays(progress, arrivalBlend, landscape);
			if (usingFallback || !map) {
				setFallbackVisibility(true);
				updateFallbackSvg(progress, walk, arrivalBlend, landscape);
				return;
			}
			setFallbackVisibility(false);
			const vw = window.innerWidth;
			const vh = window.innerHeight;
			const focus = journeyMapFocus(progress, latestGeo);
			const zoom = journeyMapZoom(progress, vw, reduceMotion);
			map.jumpTo({
				center: [focus.lng, focus.lat],
				zoom,
				padding: landscape ? {
					left: vw * (.1 + .42 * arrivalBlend),
					top: 0,
					right: 0,
					bottom: 0
				} : {
					left: vw * .1,
					top: 0,
					right: 0,
					bottom: vh * .32 * arrivalBlend
				}
			});
			if (mapReady) {
				if (map.getLayer("journey-park-overlay")) map.setPaintProperty("journey-park-overlay", "raster-opacity", journeyParkOpacity(progress, reduceMotion));
				const routeOpacities = [
					["journey-route-casing", .85 * latestReveal],
					["journey-route-border", .9 * latestReveal],
					["journey-route-preview", .7 * latestReveal],
					["journey-route-glow", .38 * latestReveal],
					["journey-route-active", latestReveal]
				];
				for (const [layerId, opacity] of routeOpacities) if (map.getLayer(layerId)) map.setPaintProperty(layerId, "line-opacity", opacity);
				const activeSource = map.getSource("journey-route-active");
				if (activeSource) activeSource.setData(latestGeo.coordinates.length >= 2 ? buildLineFeature(latestGeo.coordinates) : {
					type: "FeatureCollection",
					features: []
				});
			}
			syncMapOverlay();
		};
		const requestUpdate = () => {
			if (!frame) frame = window.requestAnimationFrame(update);
		};
		const scrollTrigger = ScrollTrigger.create({
			trigger: section,
			start: "top top",
			end: "bottom bottom",
			scrub: true,
			onUpdate: (self) => {
				triggerProgress = self.progress;
				requestUpdate();
			}
		});
		const handleResize = () => {
			ScrollTrigger.refresh();
			requestUpdate();
		};
		setFallbackVisibility(usingFallback);
		update();
		window.addEventListener("scroll", requestUpdate, { passive: true });
		window.addEventListener("resize", handleResize);
		if (MAPTILER_KEY && mapContainerRef.current) {
			const container = mapContainerRef.current;
			(async () => {
				try {
					const maptilersdk = await import("../_libs/@maptiler/sdk+[...].mjs").then((n) => n.t);
					if (disposed) return;
					maptilersdk.config.apiKey = MAPTILER_KEY;
					const { progress, walk } = computeScrollState();
					const startFocus = journeyMapFocus(progress, journeyGeoPoint(walk));
					const startZoom = journeyMapZoom(progress, window.innerWidth, reduceMotion);
					map = new maptilersdk.Map({
						container,
						style: {
							version: 8,
							sources: { satellite: {
								type: "raster",
								url: `https://api.maptiler.com/tiles/satellite-v2/tiles.json?key=${encodeURIComponent(MAPTILER_KEY)}`,
								tileSize: 256
							} },
							layers: [{
								id: "satellite",
								type: "raster",
								source: "satellite",
								paint: {
									"raster-resampling": "linear",
									"raster-contrast": .08,
									"raster-saturation": .1
								}
							}]
						},
						apiKey: MAPTILER_KEY,
						center: [startFocus.lng, startFocus.lat],
						zoom: startZoom,
						interactive: false,
						navigationControl: false,
						geolocateControl: false,
						attributionControl: { compact: true },
						projection: "mercator",
						logSDKVersion: false
					});
					map.on("load", () => {
						if (!map || disposed) return;
						mapReady = true;
						map.addSource("journey-park-source", {
							type: "image",
							url: aqua_town_park_overlay_default,
							coordinates: JOURNEY_PARK_BOUNDS.map(([lng, lat]) => [lng, lat])
						});
						map.addLayer({
							id: "journey-park-overlay",
							type: "raster",
							source: "journey-park-source",
							paint: {
								"raster-opacity": 0,
								"raster-fade-duration": 0,
								"raster-resampling": "linear"
							}
						});
						map.addSource("journey-route-base", {
							type: "geojson",
							data: buildLineFeature(JOURNEY_GEO_ROUTE)
						});
						map.addLayer({
							id: "journey-route-casing",
							type: "line",
							source: "journey-route-base",
							layout: {
								"line-cap": "round",
								"line-join": "round"
							},
							paint: {
								"line-color": "#152c44",
								"line-opacity": 0,
								"line-width": 15
							}
						});
						map.addLayer({
							id: "journey-route-border",
							type: "line",
							source: "journey-route-base",
							layout: {
								"line-cap": "round",
								"line-join": "round"
							},
							paint: {
								"line-color": "#f8fcff",
								"line-opacity": 0,
								"line-width": 11
							}
						});
						map.addLayer({
							id: "journey-route-preview",
							type: "line",
							source: "journey-route-base",
							layout: {
								"line-cap": "round",
								"line-join": "round"
							},
							paint: {
								"line-color": "#3b6cf6",
								"line-opacity": 0,
								"line-width": 7
							}
						});
						map.addSource("journey-route-active", {
							type: "geojson",
							data: {
								type: "FeatureCollection",
								features: []
							}
						});
						map.addLayer({
							id: "journey-route-glow",
							type: "line",
							source: "journey-route-active",
							layout: {
								"line-cap": "round",
								"line-join": "round"
							},
							paint: {
								"line-color": "#3b6cf6",
								"line-opacity": 0,
								"line-width": 15,
								"line-blur": 6
							}
						});
						map.addLayer({
							id: "journey-route-active",
							type: "line",
							source: "journey-route-active",
							layout: {
								"line-cap": "round",
								"line-join": "round"
							},
							paint: {
								"line-color": "#3b6cf6",
								"line-opacity": 0,
								"line-width": 7
							}
						});
						update();
					});
					map.on("render", syncMapOverlay);
					map.on("error", () => {
						if (disposed || mapReady) return;
						usingFallback = true;
						setFallbackVisibility(true);
						update();
					});
					update();
				} catch {
					if (disposed) return;
					usingFallback = true;
					setFallbackVisibility(true);
					update();
				}
			})();
		}
		return () => {
			disposed = true;
			scrollTrigger.kill();
			window.removeEventListener("scroll", requestUpdate);
			window.removeEventListener("resize", handleResize);
			if (frame) window.cancelAnimationFrame(frame);
			if (map) {
				map.remove();
				map = null;
			}
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		ref: sectionRef,
		className: "journey-section maptiler-hero relative h-[420vh]",
		"aria-label": "Scroll to follow the walking journey to Aqua Town",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "sticky top-0 h-screen overflow-hidden bg-deep",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sr-only",
					children: "Satellite map showing the canal road leading to Aqua Town"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "aerial-world absolute inset-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							ref: mapContainerRef,
							className: "absolute inset-0 h-full w-full",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							ref: svgRef,
							className: "pointer-events-none absolute inset-0 z-20 h-full w-full",
							viewBox: `0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`,
							preserveAspectRatio: "xMidYMid slice",
							"aria-hidden": "true",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("image", {
									ref: aerialImageRef,
									href: aqua_town_canal_layout_png_asset_default.url,
									x: "0",
									y: "0",
									width: VIEW_WIDTH,
									height: VIEW_HEIGHT,
									preserveAspectRatio: "xMidYMid slice"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
									ref: staticPathsRef,
									className: "opacity-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: JOURNEY_PATH,
											fill: "none",
											stroke: "var(--deep)",
											strokeOpacity: "0.85",
											strokeWidth: "15",
											strokeLinecap: "round",
											strokeLinejoin: "round",
											vectorEffect: "non-scaling-stroke"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: JOURNEY_PATH,
											fill: "none",
											stroke: "var(--primary-foreground)",
											strokeOpacity: "0.9",
											strokeWidth: "11",
											strokeLinecap: "round",
											strokeLinejoin: "round",
											vectorEffect: "non-scaling-stroke"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: JOURNEY_PATH,
											fill: "none",
											stroke: "var(--journey-path)",
											strokeOpacity: "0.7",
											strokeWidth: "7",
											strokeLinecap: "round",
											strokeLinejoin: "round",
											vectorEffect: "non-scaling-stroke"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											ref: routeRef,
											d: JOURNEY_PATH,
											fill: "none",
											stroke: "var(--journey-path)",
											strokeWidth: "7",
											strokeLinecap: "round",
											strokeLinejoin: "round",
											vectorEffect: "non-scaling-stroke",
											className: "route-active"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
									ref: startMarkerRef,
									transform: "translate(1374 380)",
									className: "start-marker opacity-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										r: "14",
										fill: "var(--deep)",
										fillOpacity: "0.78",
										stroke: "var(--primary-foreground)",
										strokeWidth: "2.5"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										r: "4.5",
										fill: "var(--sun)"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
									ref: destMarkerRef,
									transform: "translate(672 560)",
									className: "opacity-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										r: "22",
										fill: "none",
										stroke: "var(--primary-foreground)",
										strokeWidth: "2.5",
										className: "destination-ring"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										r: "8",
										fill: "var(--sun)",
										stroke: "var(--deep)",
										strokeWidth: "2.5"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							ref: walker3dWrapRef,
							"aria-hidden": "true",
							className: "pointer-events-none absolute top-0 left-0 z-20 opacity-0 will-change-transform",
							style: {
								width: `120px`,
								height: `120px`,
								transformOrigin: "0 0"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute bottom-[10px] left-1/2 h-2.5 w-8 -translate-x-1/2 rounded-full bg-ocean-950/55 blur-[2px]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WalkerR3FCanvas, { stateRef: walkerStateRef })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-deep/85 via-transparent to-deep/20" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-linear-to-b from-deep/55 to-transparent" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					ref: portraitBackdropRef,
					className: "pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[36%] bg-linear-to-t from-deep via-deep/95 to-transparent opacity-0 [@media(min-aspect-ratio:1/1)]:hidden"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					ref: introRef,
					className: "relative z-20 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-24 will-change-transform md:pb-20",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionBadge, { children: "India's First" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-5 max-w-4xl font-display text-5xl leading-[0.95] text-primary-foreground md:text-8xl",
							children: ["Follow the path to ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sun",
								children: "something big."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 max-w-xl text-lg text-primary-foreground/85",
							children: "Trace the Narmada Canal to Aquatown — India's ultimate water adventure park built for thrills, splashes, and unforgettable family fun."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					ref: arrivalRef,
					className: "pointer-events-none absolute inset-x-0 bottom-0 z-20 opacity-0 will-change-transform",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto max-w-7xl px-6 pb-8 md:pb-12",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "[@media(min-aspect-ratio:1/1)]:max-w-[44%]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionBadge, { children: "You've arrived" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "mt-3 font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-tight text-primary-foreground",
									children: ["Welcome to ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sun",
										children: "Aquatown."
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 max-w-lg text-primary-foreground/80",
									children: "Right beside the Narmada Canal in Gujarat. Keep scrolling to explore our journey and the countdown to opening day."
								})
							]
						})
					})
				})
			]
		})
	});
}
function SmoothScrollProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MotionConfig, {
		reducedMotion: "user",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReactLenis, {
			root: true,
			options: {
				lerp: .1,
				duration: 1.5,
				smoothWheel: true
			},
			children
		})
	});
}
function HomePage() {
	const lenis = useLenis();
	const [modalOpen, setModalOpen] = (0, import_react.useState)(false);
	const handleEarlyAccessClick = (event) => {
		if (lenis) {
			event.preventDefault();
			lenis.scrollTo("#notify", { offset: -40 });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "absolute inset-x-0 top-0 z-30 border-b border-border/60 bg-white/95 shadow-xs backdrop-blur-md",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-7xl items-center justify-between px-6 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#",
						"aria-label": "Aqua Town home",
						className: "inline-flex items-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: aquatown_logo_default,
							alt: "Aqua Town — India's First Inflatable Water Park",
							width: 125,
							height: 40,
							decoding: "async",
							className: "h-9 w-auto md:h-10"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#notify",
						onClick: handleEarlyAccessClick,
						className: "rounded-full bg-gradient-to-r from-aqua-500 to-ocean-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(0,163,204,0.28)] transition hover:-translate-y-0.5 hover:brightness-105",
						children: "Get early access"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollJourney, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JourneyTimeline, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chapter03Countdown, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "notify",
					"aria-labelledby": "notify-heading",
					className: "relative isolate overflow-hidden border-t border-border bg-[#f6fbfd] px-6 py-14 text-center md:py-16",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"aria-hidden": "true",
						className: "pointer-events-none absolute inset-0 -z-10",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-24 -left-40 h-96 w-96 rounded-full bg-aqua-400/15 blur-3xl" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-ocean-400/15 blur-3xl" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-[linear-gradient(rgba(0,51,77,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(0,51,77,0.035)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-3xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								initial: {
									opacity: 0,
									y: 12
								},
								whileInView: {
									opacity: 1,
									y: 0
								},
								viewport: { once: true },
								className: "mb-5 flex justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionBadge, {
									surface: "light",
									children: "Opening soon"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.h2, {
								id: "notify-heading",
								initial: {
									opacity: 0,
									y: 20
								},
								whileInView: {
									opacity: 1,
									y: 0
								},
								viewport: { once: true },
								transition: { delay: .05 },
								className: "font-display text-4xl text-ocean-950 md:text-6xl",
								children: ["Be first in ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gradient",
									children: "the water"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
								initial: {
									opacity: 0,
									y: 20
								},
								whileInView: {
									opacity: 1,
									y: 0
								},
								viewport: { once: true },
								transition: { delay: .1 },
								className: "mx-auto mt-4 max-w-xl font-medium text-ocean-800/65",
								children: "Opening 15 March 2027 beside Narmada Canal, Gujarat. Leave your details and we'll tell you before anyone else."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								initial: {
									opacity: 0,
									y: 20
								},
								whileInView: {
									opacity: 1,
									y: 0
								},
								viewport: { once: true },
								transition: { delay: .15 },
								className: "mt-6 flex justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setModalOpen(true),
									className: "cursor-pointer rounded-full bg-gradient-to-r from-aqua-500 to-ocean-600 px-8 py-3.5 font-semibold text-white shadow-[0_14px_30px_rgba(0,163,204,0.28)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_35px_rgba(0,163,204,0.38)]",
									children: "Notify me 💧"
								})
							})
						]
					})]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-border bg-[#f6fbfd] px-6 py-5 text-xs text-muted-foreground",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" Aqua Town. All rights reserved."
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-center gap-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: PARK_LOCATION.telephoneHref,
							className: "font-medium text-ocean-700 underline-offset-4 hover:underline",
							children: PARK_LOCATION.telephone
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `mailto:${PARK_LOCATION.email}`,
							className: "font-medium text-ocean-700 underline-offset-4 hover:underline",
							children: PARK_LOCATION.email
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactModal, {
				open: modalOpen,
				onClose: () => setModalOpen(false)
			})
		]
	});
}
function Index() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SmoothScrollProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomePage, {}) });
}
//#endregion
export { Index as component };
