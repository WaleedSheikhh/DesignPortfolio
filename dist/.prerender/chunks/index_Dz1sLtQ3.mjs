import { n as createComponent, r as __exportAll, t as createAstro } from "./compiler_fzsE1Kku.mjs";
import { m as maybeRenderHead, o as renderComponent, p as renderTemplate, y as addAttribute } from "./server_DtJ-imGr.mjs";
import { a as getContent, r as $$Count, t as $$BaseLayout } from "./BaseLayout_5YNwg48h.mjs";
import { t as $$Pill } from "./Pill_BX2Z_Mou.mjs";
// src/components/FilterPills.astro
createAstro("https://muhammadwaleed.design");
var $$FilterPills = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$FilterPills;
	const { options, active = [], group, mode = "single", paramName = group, includeAll = true, allLabel = "All", ariaLabel = `Filter by ${group}` } = Astro.props;
	const isAllActive = active.length === 0 || active.includes("all");
	return renderTemplate`${maybeRenderHead($$result)}<div class="filter-pills" role="group"${addAttribute(ariaLabel, "aria-label")}${addAttribute(group, "data-filter-group")}${addAttribute(mode, "data-filter-mode")}${addAttribute(paramName, "data-filter-param")}>${includeAll && renderTemplate`<button type="button" class="pill filter-pills__btn" data-filter-value="all"${addAttribute(isAllActive ? "true" : "false", "aria-pressed")}>${allLabel}</button>`}${options.map((opt) => {
		const pressed = active.includes(opt);
		return renderTemplate`<button type="button" class="pill filter-pills__btn"${addAttribute(opt, "data-filter-value")}${addAttribute(pressed ? "true" : "false", "aria-pressed")}>${opt}</button>`;
	})}</div>`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/FilterPills.astro", void 0);
// src/components/WorkList.astro
var $$WorkList = createComponent(async ($$result, $$props, $$slots) => {
	const sorted = [...await getContent("projects")].sort((a, b) => a.order - b.order);
	return renderTemplate`${maybeRenderHead($$result)}<section class="work-collection" aria-label="All projects"><div class="work-list" data-work-list>${sorted.map((project, idx) => renderTemplate`<div class="work-list__row" data-work-item${addAttribute(JSON.stringify(project.services), "data-services")}${addAttribute(project.cover.poster || project.cover.src, "data-preview-src")}${addAttribute(`${project.title} preview`, "data-preview-alt")}><a${addAttribute(`/work/${project.slug}`, "href")} class="work-list__link"><span class="work-list__index">(${String(idx + 1).padStart(2, "0")})</span><span class="work-list__title">${project.title}</span><span class="work-list__client">${project.client}</span><span class="work-list__services">${project.services.map((svc) => renderTemplate`${renderComponent($$result, "Pill", $$Pill, { "label": svc })}`)}</span><span class="work-list__year">${project.year}</span></a></div>`)}</div><div class="work-grid" data-work-grid hidden>${sorted.map((project) => renderTemplate`<article class="work-grid__card" data-work-item${addAttribute(JSON.stringify(project.services), "data-services")}><a${addAttribute(`/work/${project.slug}`, "href")}><span class="frame-label">${project.cover.frame || `${project.client} / Cover`}</span><div class="work-grid__thumb-wrap"><img${addAttribute(project.cover.poster || project.cover.src, "src")}${addAttribute(`${project.title} cover`, "alt")} width="800" height="500" loading="lazy" decoding="async" class="work-grid__thumb"></div></a><div class="work-grid__meta"><div><h2 class="work-grid__title"><a${addAttribute(`/work/${project.slug}`, "href")}>${project.title}</a></h2><p class="work-grid__client">${project.client} · ${project.year}</p></div><div class="work-grid__pills">${project.services.map((svc) => renderTemplate`${renderComponent($$result, "Pill", $$Pill, { "label": svc })}`)}</div></div></article>`)}</div><div class="work-preview" aria-hidden="true" data-work-preview><img src="" alt="" width="320" height="200" class="work-preview__img" data-work-preview-img></div></section>`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/WorkList.astro", void 0);
// src/pages/work/index.astro
var work_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const projects = await getContent("projects");
	const site = await getContent("site");
	const copy = site.copy || {};
	const serviceOptions = [
		"UI/UX Design",
		"Product Design",
		"Branding",
		"Social Graphics"
	];
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `${copy.workHeadline || "Work"} — ${site.name}`,
		"description": copy.workDescription || "Selected product design, UI/UX, brand identity, and social graphics case studies.",
		"ogImage": "/og/work.webp"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="page-intro">${renderComponent($$result, "Pill", $$Pill, {
		"label": "ALL • WORK",
		"variant": "eyebrow"
	})}<h1 class="page-intro__title">${copy.workHeadline || "Work"}<span data-work-count>${renderComponent($$result, "Count", $$Count, { "value": projects.length })}</span></h1><p class="page-intro__sub">${copy.workDescription || "Product flows, component systems, brand identities, and launch assets shipped for startups and product teams."}</p></section><div class="work-controls" data-work-page>${renderComponent($$result, "FilterPills", $$FilterPills, {
		"options": serviceOptions,
		"group": "work-service",
		"mode": "single",
		"paramName": "service",
		"ariaLabel": "Filter work by service"
	})}<div class="view-toggle" role="group" aria-label="Layout view"><button type="button" class="view-toggle__btn" data-view-mode="list" aria-pressed="true">List</button><button type="button" class="view-toggle__btn" data-view-mode="grid" aria-pressed="false">Grid</button></div></div>${renderComponent($$result, "WorkList", $$WorkList, {})}` })}`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/pages/work/index.astro", void 0);
var $$file = "C:/Users/User/Documents/GitHub/DesignPortfolio/src/pages/work/index.astro";
var $$url = "/work";
// \0virtual:astro:page:src/pages/work/index@_@astro
var page = () => work_exports;
export { page };
