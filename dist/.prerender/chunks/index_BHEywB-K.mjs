import { n as createComponent, r as __exportAll, t as createAstro } from "./compiler_fzsE1Kku.mjs";
import { m as maybeRenderHead, o as renderComponent, p as renderTemplate, y as addAttribute } from "./server_DtJ-imGr.mjs";
import { a as getContent, i as $$ButtonRoll, r as $$Count, t as $$BaseLayout } from "./BaseLayout_5YNwg48h.mjs";
import { t as $$Pill } from "./Pill_BX2Z_Mou.mjs";
// src/components/InlineMedia.astro
createAstro("https://muhammadwaleed.design");
var $$InlineMedia = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$InlineMedia;
	const { type = "flip", src = [], poster = "", alt = "", variant = "hero", class: className = "" } = Astro.props;
	const isFlip = type === "flip";
	const classes = [
		"inline-media",
		variant === "service" && "inline-media--service",
		className
	].filter(Boolean).join(" ");
	return renderTemplate`${maybeRenderHead($$result)}<span${addAttribute(classes, "class")} data-inline-media${addAttribute(type, "data-media-type")} aria-hidden="true">${isFlip ? renderTemplate`<span class="inline-media__flip" data-flipbook>${src.map((item, idx) => renderTemplate`<img${addAttribute(item, "src")}${addAttribute(idx === 0 ? alt : "", "alt")}${addAttribute(variant === "service" ? 240 : 210, "width")}${addAttribute(120, "height")} loading="eager" decoding="async"${addAttribute(["inline-media__item", { "is-active": idx === 0 }], "class:list")} data-flip-frame>`)}</span>` : renderTemplate`<video class="inline-media__video"${addAttribute(poster || void 0, "poster")} muted playsinline loop preload="none" data-viewport-video><source${addAttribute(src[0], "src")} type="video/mp4"></video>`}</span>`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/InlineMedia.astro", void 0);
// src/components/Hero.astro
var $$Hero = createComponent(async ($$result, $$props, $$slots) => {
	const site = await getContent("site");
	const copy = site.copy || {};
	return renderTemplate`${maybeRenderHead($$result)}<section class="hero" aria-label="Introduction"><h1 class="hero__title" data-hero-title><span class="sr-only">${copy.heroLine1 || "I design"} UI/UX, Product, and Branding ${copy.heroLine2 || "products"} ${copy.heroLine3 || "love to use"}.</span><span class="hero__line-mask" aria-hidden="true"><span class="hero__line" data-hero-line><span>${copy.heroLine1 || "I design"}</span><span class="hero__pills" data-hero-pills><span class="hero__pills-row">${renderComponent($$result, "Pill", $$Pill, {
		"label": "UI/UX",
		"variant": "hero"
	})}${renderComponent($$result, "Pill", $$Pill, {
		"label": "Product",
		"variant": "hero"
	})}</span>${renderComponent($$result, "Pill", $$Pill, {
		"label": "Branding",
		"variant": "hero"
	})}</span></span></span><span class="hero__line-mask" aria-hidden="true"><span class="hero__line" data-hero-line><span>${copy.heroLine2 || "products"}</span>${renderComponent($$result, "InlineMedia", $$InlineMedia, {
		"type": "flip",
		"src": site.heroFrames,
		"variant": "hero",
		"class": "hero__inline"
	})}<span>people</span></span></span><span class="hero__line-mask" aria-hidden="true"><span class="hero__line" data-hero-line><span>${copy.heroLine3 || "love to use"}</span></span></span></h1><p class="hero__sub" data-hero-sub>${copy.heroTagline || "Independent designer helping startups and brands look sharp and work beautifully."}<br><span class="hero__stat-accent">${site.stats.projectsShipped}+ projects shipped</span> for ${site.stats.clients} clients since ${site.stats.sinceYear}.</p></section>`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/Hero.astro", void 0);
// src/components/LogoMarquee.astro
var $$LogoMarquee = createComponent(async ($$result, $$props, $$slots) => {
	const clients = await getContent("clients");
	return renderTemplate`${maybeRenderHead($$result)}<section class="logo-marquee" aria-label="Selected client teams"><div class="logo-marquee__track">${[0, 1].map((dup) => renderTemplate`<div class="logo-marquee__group"${addAttribute(dup === 1 ? "true" : void 0, "aria-hidden")}><div class="logo-marquee__label-block"><span class="logo-marquee__icons" aria-hidden="true"><svg width="10" height="10" viewBox="0 0 10 10" fill="none"><rect x="1" y="1" width="8" height="8" rx="1.5" stroke="currentColor" stroke-width="1.3"></rect></svg><svg width="10" height="10" viewBox="0 0 10 10" fill="none"><circle cx="5" cy="5" r="3.6" stroke="currentColor" stroke-width="1.3"></circle></svg><svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M5 1.2L8.8 8.5H1.2L5 1.2Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"></path></svg></span><span class="logo-marquee__text">TRUSTED BY<br>GREAT TEAMS</span></div>${clients.map((c) => renderTemplate`<div class="logo-marquee__item"><img${addAttribute(c.logo, "src")}${addAttribute(dup === 0 ? c.name : "", "alt")}${addAttribute(c.width, "width")}${addAttribute(c.height, "height")} loading="eager" decoding="async" class="logo-marquee__logo"${addAttribute(`height: ${c.height}px`, "style")}></div>`)}</div>`)}</div></section>`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/LogoMarquee.astro", void 0);
// src/components/CurvedReel.astro
createAstro("https://muhammadwaleed.design");
var $$CurvedReel = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$CurvedReel;
	const { items = [], aspect = "9/16", hero = false, scrub = true } = Astro.props;
	const tiles = items.slice(0, 9);
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["curved-reel", { "curved-reel--hero": hero }], "class:list")}${addAttribute(scrub ? "true" : void 0, "data-curved-reel")}${addAttribute(hero ? void 0 : "true", "aria-hidden")}><div class="curved-reel__ring" data-reel-ring>${tiles.map((tile, idx) => {
		const k = idx - 4;
		const tileAspect = tile.aspect || aspect;
		const isVideo = tile.type === "video" || tile.src.endsWith(".mp4");
		return renderTemplate`<div class="curved-reel__tile"${addAttribute(tileAspect, "data-aspect")}${addAttribute(`--k: ${k};`, "style")}>${isVideo ? renderTemplate`<video class="curved-reel__media"${addAttribute(tile.poster || void 0, "poster")} muted playsinline loop preload="none" data-viewport-video><source${addAttribute(tile.src, "src")} type="video/mp4"></video>` : renderTemplate`<img${addAttribute(tile.src, "src")}${addAttribute(tile.alt || "", "alt")}${addAttribute(tileAspect === "9/16" ? 270 : 320, "width")}${addAttribute(tileAspect === "9/16" ? 480 : 400, "height")} loading="lazy" decoding="async" class="curved-reel__media">`}</div>`;
	})}</div></div>`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/CurvedReel.astro", void 0);
// src/components/ProjectCard.astro
createAstro("https://muhammadwaleed.design");
var $$ProjectCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ProjectCard;
	const { project, index } = Astro.props;
	const reelItems = project.cover.reel?.items?.map((src, i) => ({
		src,
		alt: `${project.title} screen ${i + 1}`
	})) || [];
	return renderTemplate`${maybeRenderHead($$result)}<article class="project-card"${addAttribute(`--i: ${index};`, "style")}${addAttribute(index, "data-work-card")}><a${addAttribute(`/work/${project.slug}`, "href")} class="project-card__media-link"${addAttribute(`View project: ${project.title}`, "aria-label")} data-work-hover-target>${project.cover.type === "video" ? renderTemplate`<video class="project-card__media"${addAttribute(project.cover.poster || void 0, "poster")} muted playsinline loop preload="none" data-viewport-video><source${addAttribute(project.cover.src, "src")} type="video/mp4"></video>` : project.cover.type === "reel" ? renderTemplate`${renderComponent($$result, "CurvedReel", $$CurvedReel, {
		"items": reelItems,
		"aspect": project.cover.reel?.aspect || "9/16",
		"scrub": true
	})}` : renderTemplate`<img${addAttribute(project.cover.src, "src")}${addAttribute(`${project.title} cover`, "alt")} width="1280" height="720"${addAttribute(index === 0 ? "eager" : "lazy", "loading")} decoding="async" class="project-card__media">`}</a><a${addAttribute(`/work/${project.slug}`, "href")} class="project-card__mobile-info"><h3 class="work-info__title">${project.title}</h3><p class="work-info__summary">${project.summary}</p><div class="work-info__stats">${project.stats.slice(0, 2).map((st) => renderTemplate`<div class="work-info__stat"><span class="work-info__stat-val">${st.prefix || ""}${st.decimals ? st.value.toFixed(st.decimals) : st.value}${st.suffix || ""}</span><span class="work-info__stat-label">${st.label}</span></div>`)}</div></a></article>`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/ProjectCard.astro", void 0);
// src/components/SelectedWork.astro
var $$SelectedWork = createComponent(async ($$result, $$props, $$slots) => {
	const projects = await getContent("projects");
	const copy = (await getContent("site")).copy;
	const featured = projects.filter((p) => p.featured).sort((a, b) => a.order - b.order);
	return renderTemplate`${maybeRenderHead($$result)}<section class="selected-work" aria-labelledby="selected-work-heading" data-selected-work><div class="selected-work__header">${renderComponent($$result, "Pill", $$Pill, {
		"label": "SELECTED • WORK",
		"variant": "eyebrow"
	})}<h2 id="selected-work-heading" class="selected-work__title" data-reveal-heading>${copy.selectedWorkTitle}${renderComponent($$result, "Count", $$Count, { "value": featured.length })}</h2><p class="selected-work__sub">${copy.selectedWorkDescription}</p></div><div class="selected-work__body"><div class="work-info" aria-live="polite">${featured.map((project, idx) => renderTemplate`<div${addAttribute(["work-info__panel", { "is-active": idx === 0 }], "class:list")}${addAttribute(idx, "data-work-panel")}${addAttribute(idx === 0 ? "false" : "true", "aria-hidden")}><h3 class="work-info__title">${project.title}</h3><p class="work-info__summary">${project.summary}</p><div class="work-info__stats">${project.stats.slice(0, 2).map((st) => renderTemplate`<div class="work-info__stat"><span class="work-info__stat-val" data-count-up${addAttribute(st.value, "data-value")}${addAttribute(st.prefix || "", "data-prefix")}${addAttribute(st.suffix || "", "data-suffix")}${addAttribute(st.decimals || 0, "data-decimals")}>${st.prefix || ""}${st.decimals ? st.value.toFixed(st.decimals) : st.value}${st.suffix || ""}</span><span class="work-info__stat-label">${st.label}</span></div>`)}</div></div>`)}</div><div class="work-cards">${featured.map((project, idx) => renderTemplate`${renderComponent($$result, "ProjectCard", $$ProjectCard, {
		"project": project,
		"index": idx
	})}`)}</div></div><div class="work-cursor-pill" data-work-cursor aria-hidden="true"><svg class="work-cursor-pill__arrow" width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1" y="6" width="2" height="2" fill="currentColor"></rect><rect x="4" y="6" width="2" height="2" fill="currentColor"></rect><rect x="7" y="6" width="2" height="2" fill="currentColor"></rect><rect x="10" y="6" width="2" height="2" fill="currentColor"></rect><rect x="7" y="3" width="2" height="2" fill="currentColor"></rect><rect x="7" y="9" width="2" height="2" fill="currentColor"></rect><rect x="9" y="4.5" width="2" height="2" fill="currentColor"></rect><rect x="9" y="7.5" width="2" height="2" fill="currentColor"></rect></svg><span>View project</span></div></section>`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/SelectedWork.astro", void 0);
// src/components/Banner.astro
var $$Banner = createComponent(async ($$result, $$props, $$slots) => {
	const site = await getContent("site");
	return renderTemplate`${maybeRenderHead($$result)}<section class="banner-section" aria-label="Explore portfolio"><div class="banner" data-banner><img${addAttribute(site.bannerImage, "src")} alt="Featured design studio backdrop" width="1440" height="432" loading="lazy" decoding="async" class="banner__media" data-banner-media><div class="banner__overlay" aria-hidden="true"></div><div class="banner__texture" aria-hidden="true"></div><div class="banner__actions" data-banner-actions>${renderComponent($$result, "ButtonRoll", $$ButtonRoll, {
		"label": "View all work",
		"href": "/work",
		"variant": "white"
	})}${renderComponent($$result, "ButtonRoll", $$ButtonRoll, {
		"label": "View social content",
		"href": "/social-content",
		"variant": "white"
	})}</div></div></section>`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/Banner.astro", void 0);
// src/components/CanvasRuler.astro
var $$CanvasRuler = createComponent(($$result, $$props, $$slots) => {
	const majors = Array.from({ length: 14 }, (_, i) => i * 100);
	const minors = Array.from({ length: 10 }, (_, i) => i);
	return renderTemplate`${maybeRenderHead($$result)}<div class="canvas-ruler" data-canvas-ruler aria-hidden="true"><div class="canvas-ruler__track" data-ruler-track>${majors.map((px) => renderTemplate`<div class="canvas-ruler__major"><span class="canvas-ruler__label">${px}</span><div class="canvas-ruler__minors">${minors.map(() => renderTemplate`<span class="canvas-ruler__minor"></span>`)}</div></div>`)}</div><div class="canvas-ruler__guide" data-ruler-guide></div></div>`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/CanvasRuler.astro", void 0);
// src/components/Services.astro
var $$Services = createComponent(async ($$result, $$props, $$slots) => {
	const services = await getContent("services");
	const site = await getContent("site");
	return renderTemplate`${maybeRenderHead($$result)}<section class="services-section" aria-labelledby="services-heading"><div class="services-section__header"><h2 id="services-heading" class="sr-only">${site.copy.servicesTitle}</h2>${renderComponent($$result, "Pill", $$Pill, {
		"label": "WHAT • I DO",
		"variant": "eyebrow"
	})}</div><div class="services-list" data-services-list>${services.map((svc, idx) => {
		const panelId = `service-panel-${svc.id}`;
		return renderTemplate`<div class="service-row"${addAttribute(idx, "data-service-row")}><button type="button" class="service-row__trigger" aria-expanded="false"${addAttribute(panelId, "aria-controls")}${addAttribute(idx, "data-service-trigger")}><span class="service-row__word">${svc.before}</span>${renderComponent($$result, "InlineMedia", $$InlineMedia, {
			"type": svc.media.type,
			"src": svc.media.src,
			"poster": svc.media.poster,
			"alt": svc.media.alt,
			"variant": "service"
		})}${svc.after && renderTemplate`<span class="service-row__word">${svc.after}</span>`}${renderComponent($$result, "Count", $$Count, {
			"value": svc.id,
			"pad": 2
		})}</button><div${addAttribute(panelId, "id")} class="service-row__details" data-service-details><div class="service-row__details-inner"><p class="service-row__desc">${svc.description}</p><div class="service-row__pills">${svc.deliverables.map((del) => renderTemplate`${renderComponent($$result, "Pill", $$Pill, { "label": del })}`)}</div></div></div></div>`;
	})}</div></section>`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/Services.astro", void 0);
// src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => ""
});
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const site = await getContent("site");
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": site.title,
		"description": site.description,
		"ogImage": "/og/home.webp"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Hero", $$Hero, {})}${renderComponent($$result, "LogoMarquee", $$LogoMarquee, {})}${renderComponent($$result, "SelectedWork", $$SelectedWork, {})}${renderComponent($$result, "Banner", $$Banner, {})}${renderComponent($$result, "CanvasRuler", $$CanvasRuler, {})}${renderComponent($$result, "Services", $$Services, {})}` })}`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/pages/index.astro", void 0);
var $$file = "C:/Users/User/Documents/GitHub/DesignPortfolio/src/pages/index.astro";
// \0virtual:astro:page:src/pages/index@_@astro
var page = () => pages_exports;
export { page };
