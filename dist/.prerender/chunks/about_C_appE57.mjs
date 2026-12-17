import { n as createComponent, r as __exportAll } from "./compiler_fzsE1Kku.mjs";
import { m as maybeRenderHead, o as renderComponent, p as renderTemplate, y as addAttribute } from "./server_DtJ-imGr.mjs";
import { a as getContent, n as $$Clock, t as $$BaseLayout } from "./BaseLayout_5YNwg48h.mjs";
import { t as $$Pill } from "./Pill_BX2Z_Mou.mjs";
// src/components/Timeline.astro
var $$Timeline = createComponent(async ($$result, $$props, $$slots) => {
	const experience = await getContent("experience");
	const minYear = 2021;
	const span = 5;
	return renderTemplate`${maybeRenderHead($$result)}<section class="timeline-section" aria-labelledby="timeline-heading"><div class="timeline__header">${renderComponent($$result, "Pill", $$Pill, {
		"label": "EXPERIENCE • TIMELINE",
		"variant": "eyebrow"
	})}<span class="frame-label">2021 — 2026</span></div><h2 id="timeline-heading" class="sr-only">Design career timeline</h2><div class="timeline__canvas" data-timeline><div class="timeline__playhead" data-timeline-playhead aria-hidden="true"></div><div class="timeline__years" aria-hidden="true">${[
		2021,
		2022,
		2023,
		2024,
		2025,
		2026
	].slice(0, 5).map((y) => renderTemplate`<div class="timeline__tick">${y}</div>`)}</div><div class="timeline__tracks">${experience.map((item) => {
		const left = (item.start - minYear) / span * 100;
		const width = (item.end - item.start) / span * 100;
		return renderTemplate`<div class="timeline__role"${addAttribute(`--left: ${left.toFixed(2)}%; --width: ${Math.max(width, 18).toFixed(2)}%;`, "style")}><span class="frame-label">${item.frame} · ${item.start}–${item.end === 2026 ? "Present" : Math.floor(item.end)}</span><h3 class="timeline__role-title">${item.role}</h3><p class="timeline__role-company">${item.company}</p></div>`;
	})}</div></div><ul class="timeline__mobile-list">${experience.map((item) => renderTemplate`<li class="timeline__mobile-row"><div><h3 class="timeline__role-title">${item.role}</h3><p class="timeline__role-company">${item.company}</p></div><span class="frame-label">${item.start}–${item.end === 2026 ? "Present" : Math.floor(item.end)}</span></li>`)}</ul></section>`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/Timeline.astro", void 0);
// src/pages/about.astro
var about_exports = /* @__PURE__ */ __exportAll({
	default: () => $$About,
	file: () => $$file,
	url: () => $$url
});
var $$About = createComponent(async ($$result, $$props, $$slots) => {
	const site = await getContent("site");
	const services = await getContent("services");
	const copy = site.copy || {};
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `About Me — ${site.name}`,
		"description": copy.aboutDescription || `About ${site.name} — independent product, UI/UX, and brand designer turning complex workflows into intuitive digital products.`,
		"ogImage": "/og/about.webp"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="about-hero" aria-label="Introduction"><h1 class="about-hero__title"><span class="sr-only">${copy.aboutHeadline || `Hi, I'm ${site.name} — a designer who turns ideas into products.`}</span><span class="about-hero__line" aria-hidden="true">${copy.aboutLine1 || "Hi, I'm Waleed —"}</span><span class="about-hero__line" aria-hidden="true">${copy.aboutLine2 || "a designer who turns"}</span><span class="about-hero__line" aria-hidden="true">${copy.aboutLine3 || "ideas into products"}</span></h1></section><section class="about-bio" aria-label="Biography and studio info"><div class="about-bio__meta"><div class="about-bio__meta-item"><span class="about-bio__meta-label">Based in</span><span class="about-bio__meta-val">${site.city}</span>${renderComponent($$result, "Clock", $$Clock, { "timezone": site.timezone })}</div><div class="about-bio__meta-item"><span class="about-bio__meta-label">Experience</span><span class="about-bio__meta-val">${site.stats.experienceYears}+ yrs</span></div></div><div class="about-bio__copy"><p>${copy.aboutParagraph1 || "I'm a product designer focused on turning complex workflows into intuitive, high-craft digital products — from early information architecture and rapid prototyping to scalable design systems built for clean engineering handoff."}</p><p>${copy.aboutParagraph2 || "Whether shaping a zero-to-one AI product, untangling core user flows, or defining reusable UI foundations across web and mobile, every screen is grounded in usability, visual hierarchy, and measurable product outcomes."}</p></div></section><section class="about-stats" aria-label="Studio numbers"><div class="work-info__stat"><span class="work-info__stat-val" data-count-up${addAttribute(site.stats.experienceYears, "data-value")} data-suffix="+ yrs">${site.stats.experienceYears}+ yrs</span><span class="work-info__stat-label">Years of experience</span></div><div class="work-info__stat"><span class="work-info__stat-val" data-count-up${addAttribute(site.stats.projectsShipped, "data-value")} data-suffix="+">${site.stats.projectsShipped}+</span><span class="work-info__stat-label">Projects shipped</span></div><div class="work-info__stat"><span class="work-info__stat-val" data-count-up${addAttribute(site.stats.aiProducts, "data-value")} data-suffix="+">${site.stats.aiProducts}+</span><span class="work-info__stat-label">AI products</span></div></section><section class="about-services" aria-labelledby="about-services-heading">${renderComponent($$result, "Pill", $$Pill, {
		"label": "SERVICES • RECAP",
		"variant": "eyebrow"
	})}<h2 id="about-services-heading" class="sr-only">Core services</h2><div class="about-services__list">${services.map((svc) => renderTemplate`<a${addAttribute(`/work?service=${encodeURIComponent(svc.name)}`, "href")} class="about-services__row"><span class="about-services__name">${svc.name}</span><span class="about-services__pills">${svc.deliverables.map((d) => renderTemplate`${renderComponent($$result, "Pill", $$Pill, { "label": d })}`)}</span></a>`)}</div></section><section class="about-toolkit" aria-label="Design toolkit"><div>${renderComponent($$result, "Pill", $$Pill, {
		"label": "TOOLKIT",
		"variant": "eyebrow"
	})}</div><div class="about-toolkit__cloud">${site.toolkit.map((tool) => renderTemplate`${renderComponent($$result, "Pill", $$Pill, { "label": tool })}`)}</div></section>${renderComponent($$result, "Timeline", $$Timeline, {})}` })}`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/pages/about.astro", void 0);
var $$file = "C:/Users/User/Documents/GitHub/DesignPortfolio/src/pages/about.astro";
var $$url = "/about";
// \0virtual:astro:page:src/pages/about@_@astro
var page = () => about_exports;
export { page };
