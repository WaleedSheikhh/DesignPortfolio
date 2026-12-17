import { n as createComponent, r as __exportAll, t as createAstro } from "./compiler_fzsE1Kku.mjs";
import { m as maybeRenderHead, o as renderComponent, p as renderTemplate, y as addAttribute } from "./server_DtJ-imGr.mjs";
import { a as getContent, i as $$ButtonRoll, n as $$Clock, t as $$BaseLayout } from "./BaseLayout_5YNwg48h.mjs";
// src/components/PixelHeart.astro
createAstro("https://muhammadwaleed.design");
var $$PixelHeart = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PixelHeart;
	const { class: className = "", decorative = true } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<svg${addAttribute(["pixel-heart", className].filter(Boolean).join(" "), "class")} viewBox="0 0 7 6" width="28" height="24" fill="none" shape-rendering="crispEdges"${addAttribute(decorative ? "true" : void 0, "aria-hidden")} data-pixel-heart>${[
		{
			x: 1,
			y: 0
		},
		{
			x: 2,
			y: 0
		},
		{
			x: 4,
			y: 0
		},
		{
			x: 5,
			y: 0
		},
		{
			x: 0,
			y: 1
		},
		{
			x: 1,
			y: 1,
			hi: true
		},
		{
			x: 2,
			y: 1
		},
		{
			x: 3,
			y: 1
		},
		{
			x: 4,
			y: 1
		},
		{
			x: 5,
			y: 1
		},
		{
			x: 6,
			y: 1
		},
		{
			x: 0,
			y: 2
		},
		{
			x: 1,
			y: 2,
			hi: true
		},
		{
			x: 2,
			y: 2
		},
		{
			x: 3,
			y: 2
		},
		{
			x: 4,
			y: 2
		},
		{
			x: 5,
			y: 2
		},
		{
			x: 6,
			y: 2
		},
		{
			x: 1,
			y: 3
		},
		{
			x: 2,
			y: 3
		},
		{
			x: 3,
			y: 3
		},
		{
			x: 4,
			y: 3
		},
		{
			x: 5,
			y: 3
		},
		{
			x: 2,
			y: 4
		},
		{
			x: 3,
			y: 4
		},
		{
			x: 4,
			y: 4
		},
		{
			x: 3,
			y: 5
		}
	].map((p) => renderTemplate`<rect${addAttribute(p.x, "x")}${addAttribute(p.y, "y")} width="1" height="1"${addAttribute(p.hi ? "var(--c-orange-200)" : "var(--accent)", "fill")} data-heart-pixel></rect>`)}</svg>`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/PixelHeart.astro", void 0);
// src/components/ContactForm.astro
var $$ContactForm = createComponent(async ($$result, $$props, $$slots) => {
	const site = await getContent("site");
	const needs = site.formOptions.needs;
	const budgets = site.formOptions.budgets;
	const timelines = site.formOptions.timelines;
	return renderTemplate`${maybeRenderHead($$result)}<div class="contact-form-wrap" data-contact-form-wrap><form class="contact-form" method="POST"${addAttribute(site.formEndpoint, "action")} data-contact-form${addAttribute(site.formEndpoint, "data-endpoint")}${addAttribute(site.email, "data-fallback-email")} novalidate><div class="sr-only" aria-hidden="true"><label for="contact-company-hp">Leave this field empty</label><input id="contact-company-hp" type="text" name="_gotcha" tabindex="-1" autocomplete="off"></div><div class="contact-form__group"><span class="contact-form__label">I need</span><div class="filter-pills" role="group" aria-label="Services needed" data-pill-select="multi" data-pill-input="need">${needs.map((item) => renderTemplate`<button type="button" class="pill filter-pills__btn"${addAttribute(item, "data-pill-option")} aria-pressed="false">${item}</button>`)}</div><input type="hidden" name="need" value="" data-hidden-need><span class="contact-form__error" data-error-for="need" aria-live="polite"></span></div><div class="contact-form__group"><span class="contact-form__label">Budget</span><div class="filter-pills" role="group" aria-label="Estimated budget" data-pill-select="single" data-pill-input="budget">${budgets.map((item) => renderTemplate`<button type="button" class="pill filter-pills__btn"${addAttribute(item, "data-pill-option")} aria-pressed="false">${item}</button>`)}</div><input type="hidden" name="budget" value="" data-hidden-budget><span class="contact-form__error" data-error-for="budget" aria-live="polite"></span></div><div class="contact-form__group"><span class="contact-form__label">Timeline</span><div class="filter-pills" role="group" aria-label="Target timeline" data-pill-select="single" data-pill-input="timeline">${timelines.map((item) => renderTemplate`<button type="button" class="pill filter-pills__btn"${addAttribute(item, "data-pill-option")} aria-pressed="false">${item}</button>`)}</div><input type="hidden" name="timeline" value="" data-hidden-timeline><span class="contact-form__error" data-error-for="timeline" aria-live="polite"></span></div><div class="contact-form__group"><label class="contact-form__label" for="contact-name">Name *</label><input id="contact-name" class="contact-form__input" type="text" name="name" placeholder="Your full name" required autocomplete="name"><span class="contact-form__error" data-error-for="name" aria-live="polite"></span></div><div class="contact-form__group"><label class="contact-form__label" for="contact-email">Email *</label><input id="contact-email" class="contact-form__input" type="email" name="email" placeholder="you@company.com" required autocomplete="email"><span class="contact-form__error" data-error-for="email" aria-live="polite"></span></div><div class="contact-form__group"><label class="contact-form__label" for="contact-company">Company (optional)</label><input id="contact-company" class="contact-form__input" type="text" name="company" placeholder="Studio or startup name" autocomplete="organization"></div><div class="contact-form__group"><label class="contact-form__label" for="contact-message">Project details *</label><textarea id="contact-message" class="contact-form__textarea" name="message" placeholder="Tell me briefly about your product, goals, and deliverables." required></textarea><span class="contact-form__error" data-error-for="message" aria-live="polite"></span></div><div class="contact-form__status" data-form-status aria-live="polite"></div><div class="contact-form__submit">${renderComponent($$result, "ButtonRoll", $$ButtonRoll, {
		"label": "Send message",
		"type": "submit",
		"variant": "dark"
	})}</div></form><div class="contact-success" data-contact-success hidden><h2 class="contact-success__title"><span>Thanks — I'll be in touch.</span>${renderComponent($$result, "PixelHeart", $$PixelHeart, {})}</h2><p class="text-muted">Your inquiry has been received.</p></div></div>`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/ContactForm.astro", void 0);
// src/pages/contact.astro
var contact_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Contact,
	file: () => $$file,
	url: () => $$url
});
var $$Contact = createComponent(async ($$result, $$props, $$slots) => {
	const site = await getContent("site");
	const copy = site.copy || {};
	const socials = [
		{
			label: "Dribbble",
			href: site.socials.dribbble
		},
		{
			label: "Behance",
			href: site.socials.behance
		},
		{
			label: "Instagram",
			href: site.socials.instagram
		},
		{
			label: "LinkedIn",
			href: site.socials.linkedin
		}
	];
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `Contact — ${site.name}`,
		"description": copy.contactDescription || `Start a product design, UI/UX, brand identity, or social graphics project with ${site.name}.`,
		"ogImage": "/og/contact.webp",
		"showFooterCta": false
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="page-intro" aria-label="Contact header"><h1 class="page-intro__title"><span class="sr-only">${copy.contactHeadline || "Let's make something great"}</span><span aria-hidden="true">${copy.contactHeadline || "Let's make something great"}</span></h1></section><section class="contact-layout" aria-label="Contact details and project form" data-contact-page><div class="contact-info"><div><span class="frame-label">EMAIL</span><div class="contact-email-row"><a${addAttribute(`mailto:${site.email}`, "href")} class="contact-email">${site.email}</a><button type="button" class="contact-copy-btn"${addAttribute(site.email, "data-copy-email")}><svg class="contact-copy-btn__icon" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" stroke="currentColor" stroke-width="1.4"></rect><path d="M10.5 3.5V3a1.5 1.5 0 0 0-1.5-1.5H3A1.5 1.5 0 0 0 1.5 3v6A1.5 1.5 0 0 0 3 10.5h.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"></path></svg><span data-copy-label>Copy email</span></button></div></div><div class="contact-meta-block"><span class="frame-label">SOCIALS</span><div class="contact-socials">${socials.map((s) => renderTemplate`<a${addAttribute(s.href, "href")} target="_blank" rel="noopener noreferrer">${s.label}</a>`)}</div></div><div class="contact-meta-block"><span class="frame-label">STUDIO</span><span>${site.city}</span>${renderComponent($$result, "Clock", $$Clock, { "timezone": site.timezone })}</div></div>${renderComponent($$result, "ContactForm", $$ContactForm, {})}</section>` })}`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/pages/contact.astro", void 0);
var $$file = "C:/Users/User/Documents/GitHub/DesignPortfolio/src/pages/contact.astro";
var $$url = "/contact";
// \0virtual:astro:page:src/pages/contact@_@astro
var page = () => contact_exports;
export { page };
