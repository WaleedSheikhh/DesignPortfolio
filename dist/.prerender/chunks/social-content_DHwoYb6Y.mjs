import { n as createComponent, r as __exportAll } from "./compiler_fzsE1Kku.mjs";
import { m as maybeRenderHead, o as renderComponent, p as renderTemplate, y as addAttribute } from "./server_DtJ-imGr.mjs";
import { a as getContent, t as $$BaseLayout } from "./BaseLayout_5YNwg48h.mjs";
import { t as $$Pill } from "./Pill_BX2Z_Mou.mjs";
// src/pages/social-content.astro
var social_content_exports = /* @__PURE__ */ __exportAll({
	default: () => $$SocialContent,
	file: () => $$file,
	url: () => $$url
});
var $$SocialContent = createComponent(async ($$result, $$props, $$slots) => {
	const posts = await getContent("posts");
	const site = await getContent("site");
	const copy = site.copy || {};
	const sliderPosts = posts.slice(0, 14);
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `${copy.socialHeadline || "Social Content"} — ${site.name}`,
		"description": copy.socialDescription || "Campaign graphics, launch visuals, carousels, and motion posts designed for startups and creative teams.",
		"ogImage": "/og/social-content.webp"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="page-intro page-intro--center">${renderComponent($$result, "Pill", $$Pill, {
		"label": "SOCIAL • CONTENT",
		"variant": "eyebrow"
	})}<h1 class="page-intro__title">${copy.socialHeadline || "Social content"}</h1><p class="page-intro__sub">${copy.socialDescription || "Modular post systems, launch campaigns, editorial carousels, and short-form motion pieces."}</p></section><section class="social-reel-wrap" aria-label="Featured social content slider" data-social-slider-wrap><div class="social-slider" data-social-slider><div class="social-slider__track" data-social-slider-track>${sliderPosts.map((post) => {
		const isVideo = post.type === "video";
		const lightboxSrc = isVideo ? post.src : post.src;
		return renderTemplate`<button type="button" class="social-slide"${addAttribute(post.aspect, "data-aspect")} data-lightbox-trigger="true" data-lightbox-group="social"${addAttribute(post.type, "data-lightbox-type")}${addAttribute(lightboxSrc, "data-lightbox-src")}${addAttribute(post.poster || "", "data-lightbox-poster")}${addAttribute(`${post.client} · ${post.platform}`, "data-lightbox-caption")}${addAttribute(post.alt, "data-lightbox-alt")}>${isVideo ? renderTemplate`<video class="social-slide__media"${addAttribute(post.poster || void 0, "poster")} muted playsinline loop preload="none" data-hover-video><source${addAttribute(post.src, "src")} type="video/mp4"></video>` : renderTemplate`<img${addAttribute(post.src, "src")}${addAttribute(post.alt, "alt")} width="360"${addAttribute(post.aspect === "9/16" ? 640 : post.aspect === "1/1" ? 360 : 450, "height")} loading="eager" decoding="async" class="social-slide__media">`}<span class="social-slide__badge">${post.client} · ${post.platform}</span></button>`;
	})}</div></div></section>` })}`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/pages/social-content.astro", void 0);
var $$file = "C:/Users/User/Documents/GitHub/DesignPortfolio/src/pages/social-content.astro";
var $$url = "/social-content";
// \0virtual:astro:page:src/pages/social-content@_@astro
var page = () => social_content_exports;
export { page };
