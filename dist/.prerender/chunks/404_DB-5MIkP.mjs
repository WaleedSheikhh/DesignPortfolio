import { n as createComponent, r as __exportAll } from "./compiler_fzsE1Kku.mjs";
import { m as maybeRenderHead, o as renderComponent, p as renderTemplate } from "./server_DtJ-imGr.mjs";
import { i as $$ButtonRoll, t as $$BaseLayout } from "./BaseLayout_5YNwg48h.mjs";
import { t as $$Pill } from "./Pill_BX2Z_Mou.mjs";
// src/pages/404.astro
var _404_exports = /* @__PURE__ */ __exportAll({
	default: () => $$404,
	file: () => $$file,
	url: () => $$url
});
var $$404 = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": "404 — Frame Not Found",
		"description": "The requested page could not be found on this canvas."
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="hero" aria-label="Page not found">${renderComponent($$result, "Pill", $$Pill, {
		"label": "ERROR • 404",
		"variant": "eyebrow"
	})}<h1 class="hero__title" style="margin-top: var(--s-5);"><span class="hero__line-mask"><span class="hero__line" data-hero-line>Frame not</span></span><span class="hero__line-mask"><span class="hero__line" data-hero-line>found on this</span></span><span class="hero__line-mask"><span class="hero__line" data-hero-line>canvas</span></span></h1><p class="hero__sub">The artboard you requested has moved or doesn't exist.</p><div style="margin-top: var(--s-6);">${renderComponent($$result, "ButtonRoll", $$ButtonRoll, {
		"label": "Back to home",
		"href": "/",
		"variant": "dark",
		"icon": "↗"
	})}</div></section>` })}`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/pages/404.astro", void 0);
var $$file = "C:/Users/User/Documents/GitHub/DesignPortfolio/src/pages/404.astro";
var $$url = "/404";
// \0virtual:astro:page:src/pages/404@_@astro
var page = () => _404_exports;
export { page };
