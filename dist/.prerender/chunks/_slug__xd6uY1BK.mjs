import { n as createComponent, r as __exportAll, t as createAstro } from "./compiler_fzsE1Kku.mjs";
import { m as maybeRenderHead, o as renderComponent, p as renderTemplate, y as addAttribute } from "./server_DtJ-imGr.mjs";
import { a as getContent, i as $$ButtonRoll, t as $$BaseLayout } from "./BaseLayout_5YNwg48h.mjs";
import { t as $$Pill } from "./Pill_BX2Z_Mou.mjs";
// src/pages/work/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://muhammadwaleed.design");
async function getStaticPaths() {
	const projects = await getContent("projects");
	const testimonials = await getContent("testimonials");
	const ordered = [...projects].sort((a, b) => a.order - b.order);
	return ordered.map((project, idx) => {
		const nextProject = ordered[(idx + 1) % ordered.length];
		const testimonial = testimonials.find((t) => t.projectSlug === project.slug) || null;
		return {
			params: { slug: project.slug },
			props: {
				project,
				nextProject,
				testimonial
			}
		};
	});
}
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const site = await getContent("site");
	const { project, nextProject, testimonial } = Astro.props;
	const creativeWorkSchema = {
		"@context": "https://schema.org",
		"@type": "CreativeWork",
		name: project.title,
		description: project.summary,
		datePublished: String(project.year),
		creator: {
			"@type": "Person",
			name: site.name
		},
		image: new URL(project.cover.poster || project.cover.src, Astro.site || "https://muhammadwaleed.design").toString()
	};
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `${project.title} — ${site.name}`,
		"description": project.summary,
		"ogImage": project.cover.poster || project.cover.src,
		"structuredData": creativeWorkSchema
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<article data-case-study><header class="page-intro"><a href="/work" class="page-intro__back"><span aria-hidden="true">←</span> Work</a><h1 class="page-intro__title">${project.title}</h1></header><dl class="case-meta"><div><dt class="case-meta__label">Client</dt><dd class="case-meta__val">${project.client}</dd></div><div><dt class="case-meta__label">Year</dt><dd class="case-meta__val tabular">${project.year}</dd></div><div><dt class="case-meta__label">Role</dt><dd class="case-meta__val">${project.role}</dd></div><div><dt class="case-meta__label">Services</dt><dd class="case-meta__pills">${project.services.map((svc) => renderTemplate`${renderComponent($$result, "Pill", $$Pill, { "label": svc })}`)}</dd></div></dl><div class="case-subbar"><div class="case-tools"><span class="frame-label">TOOLS</span><span>${project.tools.join(" · ")}</span></div>${project.liveUrl && renderTemplate`${renderComponent($$result, "ButtonRoll", $$ButtonRoll, {
		"label": "Visit live site",
		"href": project.liveUrl,
		"target": "_blank",
		"icon": "↗",
		"variant": "grey"
	})}`}</div><div class="case-cover"><div class="case-cover__frame">${project.cover.type === "video" ? renderTemplate`<video class="case-cover__media"${addAttribute(project.cover.poster || void 0, "poster")} muted playsinline loop preload="none" data-case-cover-media data-viewport-video><source${addAttribute(project.cover.src, "src")} type="video/mp4"></video>` : renderTemplate`<img${addAttribute(project.cover.poster || project.cover.src, "src")}${addAttribute(`${project.title} cover frame`, "alt")} width="1440" height="810" loading="eager" decoding="async" class="case-cover__media" data-case-cover-media>`}</div></div><section class="case-story" aria-label="Case study narrative"><div class="case-story__row"><div>${renderComponent($$result, "Pill", $$Pill, {
		"label": "OVERVIEW",
		"variant": "eyebrow"
	})}</div><p class="case-story__text">${project.summary}</p></div><div class="case-story__row"><div>${renderComponent($$result, "Pill", $$Pill, {
		"label": "CHALLENGE",
		"variant": "eyebrow"
	})}</div><p class="case-story__text">${project.challenge}</p></div><div class="case-story__row"><div>${renderComponent($$result, "Pill", $$Pill, {
		"label": "SOLUTION",
		"variant": "eyebrow"
	})}</div><p class="case-story__text">${project.solution}</p></div></section><section class="case-gallery" aria-label="Project screens and artboards">${project.gallery.map((item) => renderTemplate`<figure${addAttribute(["case-gallery__item", item.layout === "full" ? "case-gallery__item--full" : "case-gallery__item--half"], "class:list")}><figcaption class="frame-label">Frame — ${item.frame}</figcaption><div class="case-gallery__media-wrap" data-gallery-reveal><img${addAttribute(item.src, "src")}${addAttribute(item.alt, "alt")}${addAttribute(item.layout === "full" ? 1400 : 720, "width")}${addAttribute(item.layout === "full" ? 875 : 540, "height")} loading="lazy" decoding="async" class="case-gallery__img"></div></figure>`)}</section><section class="case-results" aria-label="Outcomes"><div>${renderComponent($$result, "Pill", $$Pill, {
		"label": "RESULTS",
		"variant": "eyebrow"
	})}</div><div class="case-results__grid">${project.stats.map((st) => renderTemplate`<div class="work-info__stat"><span class="work-info__stat-val" data-count-up${addAttribute(st.value, "data-value")}${addAttribute(st.prefix || "", "data-prefix")}${addAttribute(st.suffix || "", "data-suffix")}${addAttribute(st.decimals || 0, "data-decimals")}>${st.prefix || ""}${st.decimals ? st.value.toFixed(st.decimals) : st.value}${st.suffix || ""}</span><span class="work-info__stat-label">${st.label}</span></div>`)}</div></section>${testimonial && renderTemplate`<section class="case-testimonial" aria-label="Client testimonial"><div>${renderComponent($$result, "Pill", $$Pill, {
		"label": "CLIENT • NOTE",
		"variant": "eyebrow"
	})}</div><div class="case-testimonial__card"><div class="testimonial-card__top"><blockquote class="testimonial-card__quote">${testimonial.quote}</blockquote><span class="testimonial-card__mark" aria-hidden="true">”</span></div><div class="testimonial-card__author"><img${addAttribute(testimonial.avatar, "src")}${addAttribute(testimonial.name, "alt")} width="24" height="24" loading="lazy" decoding="async" class="testimonial-card__avatar"><div><div class="testimonial-card__name">${testimonial.name}</div><div class="testimonial-card__role">${testimonial.role}, ${testimonial.company}</div></div></div></div></section>`}<section class="case-next" aria-label="Next case study">${renderComponent($$result, "Pill", $$Pill, {
		"label": "NEXT • PROJECT",
		"variant": "eyebrow"
	})}<div><a${addAttribute(`/work/${nextProject.slug}`, "href")} class="case-next__link"><span>${nextProject.title}</span><span class="case-next__inline" aria-hidden="true"><img${addAttribute(nextProject.cover.poster || nextProject.cover.src, "src")} alt="" width="210" height="120" loading="lazy" decoding="async"></span><span aria-hidden="true">↗</span></a></div></section></article>` })}`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/pages/work/[slug].astro", void 0);
var $$file = "C:/Users/User/Documents/GitHub/DesignPortfolio/src/pages/work/[slug].astro";
var $$url = "/work/[slug]";
// \0virtual:astro:page:src/pages/work/[slug]@_@astro
var page = () => _slug__exports;
export { page };
