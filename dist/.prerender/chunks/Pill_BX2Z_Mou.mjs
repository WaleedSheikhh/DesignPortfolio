import { n as createComponent, t as createAstro } from "./compiler_fzsE1Kku.mjs";
import { m as maybeRenderHead, p as renderTemplate, y as addAttribute } from "./server_DtJ-imGr.mjs";
// src/components/Pill.astro
createAstro("https://muhammadwaleed.design");
var $$Pill = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Pill;
	const { label, variant = "default", class: className = "" } = Astro.props;
	const classes = [
		"pill",
		variant === "active" && "pill--active",
		variant === "hero" && "pill--hero",
		variant === "eyebrow" && "pill--eyebrow",
		className
	].filter(Boolean).join(" ");
	return renderTemplate`${maybeRenderHead($$result)}<span${addAttribute(classes, "class")}>${label}</span>`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/Pill.astro", void 0);
export { $$Pill as t };
